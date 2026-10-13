# Deploy a Next.js Application with Docker, Google Cloud Build, and Cloud Run

> Last verified: 2026-10-13

This guide builds a production Docker image for an existing Next.js application, stores it in Artifact Registry, and deploys it to Cloud Run through Cloud Build.

```text
Next.js source -> Cloud Build -> Docker image -> Artifact Registry -> Cloud Run -> HTTPS URL
```

The example uses Next.js standalone output because it copies only the files required at runtime into `.next/standalone`. Next.js also generates a minimal `server.js`; `public` and `.next/static` must be copied separately. [Next.js standalone output documentation](https://nextjs.org/docs/app/api-reference/config/next-config-js/output)

## What you will create

- `next.config.js` — enables standalone output.
- `Dockerfile` — builds and runs the app as a non-root user.
- `.dockerignore` — keeps local artifacts and secrets out of the build context.
- `cloudbuild.yaml` — builds, pushes, and deploys the image.
- An Artifact Registry Docker repository.
- Separate service accounts for Cloud Build and the Cloud Run application.
- A public Cloud Run service. A private-service alternative is included later.

## Prerequisites

You need:

1. An existing Next.js project with `package.json`, `package-lock.json`, and a working `npm run build` script.
2. A Google Cloud project with billing enabled.
3. The Google Cloud CLI installed.
4. Permission to enable APIs, create service accounts and repositories, and grant IAM roles. In an organization-managed project, an administrator may need to run the IAM commands.
5. Docker only if you want to test the image locally; Cloud Build performs the cloud build without local Docker.

Current Next.js releases require Node.js 20.9 or newer. This tutorial pins the Node.js 24.13 slim image used by the official Next.js Docker example at the time of verification. Review and update the pinned LTS version during normal dependency maintenance. [Next.js system requirements](https://nextjs.org/docs/app/getting-started/installation) · [official Next.js Docker example](https://github.com/vercel/next.js/blob/canary/examples/with-docker/Dockerfile)

Run all file and build commands from the Next.js project root.

## Step 1: Authenticate and define deployment values

`gcloud init` authenticates the CLI and creates or updates its active configuration. [Google Cloud CLI initialization](https://cloud.google.com/sdk/docs/initialize)

```bash
gcloud init
```

Choose one region for Cloud Build, Artifact Registry, and Cloud Run. Keeping them together makes the configuration easier to reason about and avoids unnecessary cross-region transfer.

```bash
export PROJECT_ID="your-google-cloud-project-id"
export REGION="us-central1"
export REPOSITORY="nextjs-images"
export SERVICE_NAME="nextjs-app"

export BUILD_SA="cloud-build-nextjs"
export RUNTIME_SA="cloud-run-nextjs"
export BUILD_SA_EMAIL="${BUILD_SA}@${PROJECT_ID}.iam.gserviceaccount.com"
export RUNTIME_SA_EMAIL="${RUNTIME_SA}@${PROJECT_ID}.iam.gserviceaccount.com"
export DEPLOYER_ACCOUNT="$(gcloud config get-value account)"

gcloud config set project "$PROJECT_ID"
gcloud config set run/region "$REGION"
```

Use the same `PROJECT_ID`, `REGION`, `REPOSITORY`, and `SERVICE_NAME` values throughout the guide.

## Step 2: Enable the required Google Cloud APIs

Cloud Build's Cloud Run deployment guide requires Cloud Build, Cloud Run, Artifact Registry, and Resource Manager. This tutorial also enables IAM for the dedicated service accounts. [Deploying to Cloud Run using Cloud Build](https://cloud.google.com/build/docs/deploying-builds/deploy-cloud-run)

```bash
gcloud services enable \
  cloudbuild.googleapis.com \
  run.googleapis.com \
  artifactregistry.googleapis.com \
  cloudresourcemanager.googleapis.com \
  iam.googleapis.com
```

## Step 3: Enable standalone output in Next.js

Create or update `next.config.js`:

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
}

module.exports = nextConfig
```

If your project already has a Next.js configuration, add only `output: 'standalone'` and preserve its other settings. If it uses ESM, put the equivalent object in `next.config.mjs` and use `export default nextConfig`.

Standalone output is not compatible with a custom Next.js server without additional work; it generates its own minimal `server.js`. [Next.js custom server guidance](https://nextjs.org/docs/app/guides/custom-server)

## Step 4: Add a production Dockerfile

Create `Dockerfile`:

```dockerfile
# syntax=docker/dockerfile:1

ARG NODE_VERSION=24.13.0-slim

FROM node:${NODE_VERSION} AS dependencies
WORKDIR /app
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci --no-audit --no-fund

FROM node:${NODE_VERSION} AS builder
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=dependencies /app/node_modules ./node_modules
COPY . .
RUN mkdir -p public && npm run build

FROM node:${NODE_VERSION} AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=8080
ENV HOSTNAME=0.0.0.0

RUN mkdir .next && chown node:node .next
COPY --from=builder --chown=node:node /app/public ./public
COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static

USER node
EXPOSE 8080
CMD ["node", "server.js"]
```

This is an npm-only example to keep the deployment small. Adapt the dependency command if the project uses pnpm, Yarn, or Bun.

Why these details matter:

- The multi-stage build leaves source code, development dependencies, and the full build toolchain out of the runtime stage.
- `npm ci` uses the committed lockfile for a reproducible dependency install.
- The runtime uses the base image's non-root `node` user.
- Cloud Run requires the ingress container to listen on `0.0.0.0` and the injected `PORT`; port `8080` is the default. [Cloud Run container runtime contract](https://cloud.google.com/run/docs/container-contract)
- Next.js supports `PORT` and `HOSTNAME` for its generated standalone server. [Next.js standalone server settings](https://nextjs.org/docs/app/api-reference/config/next-config-js/output)

`mkdir -p public` keeps the image build working for applications that do not have a `public` directory.

## Step 5: Add `.dockerignore`

Create `.dockerignore`:

```dockerignore
node_modules
.next
.git
.gitignore
.DS_Store
npm-debug.log*
.env*
!.env.example
README.md
cloudbuild.yaml
```

Ignoring `.env*` prevents local credentials from entering the Docker build context. Next.js recommends keeping environment files out of version control and exposing only intentionally public values with the `NEXT_PUBLIC_` prefix. [Next.js production checklist](https://nextjs.org/docs/app/guides/production-checklist)

## Step 6: Test the container locally

This step is optional but catches application and Docker errors before a cloud build.

```bash
docker build --tag "${SERVICE_NAME}:local" .
docker run --rm --publish 8080:8080 "${SERVICE_NAME}:local"
```

Open `http://localhost:8080` or, in another terminal, run:

```bash
curl --fail --show-error http://localhost:8080
```

Stop the container with `Ctrl+C`.

## Step 7: Create an Artifact Registry repository

Artifact Registry image names use the form `REGION-docker.pkg.dev/PROJECT_ID/REPOSITORY/IMAGE:TAG`. [Artifact Registry repository and image names](https://cloud.google.com/artifact-registry/docs/docker/names)

```bash
gcloud artifacts repositories create "$REPOSITORY" \
  --project="$PROJECT_ID" \
  --location="$REGION" \
  --repository-format=docker \
  --description="Next.js Cloud Run images"
```

Verify it:

```bash
gcloud artifacts repositories describe "$REPOSITORY" \
  --project="$PROJECT_ID" \
  --location="$REGION"
```

The repository must exist before Cloud Build can push to it. [Create an Artifact Registry repository](https://cloud.google.com/artifact-registry/docs/repositories/create-repos)

## Step 8: Create dedicated service accounts

Use one identity for the build/deploy pipeline and another for the running application:

```bash
gcloud iam service-accounts create "$BUILD_SA" \
  --project="$PROJECT_ID" \
  --display-name="Next.js Cloud Build deployer"

gcloud iam service-accounts create "$RUNTIME_SA" \
  --project="$PROJECT_ID" \
  --display-name="Next.js Cloud Run runtime"
```

Do not create or download service-account keys. Cloud Build and Cloud Run attach these identities directly.

## Step 9: Grant IAM permissions

Run these commands as a project IAM administrator. Google's Cloud Build-to-Cloud-Run guide lists Cloud Run Admin, Storage Admin, Artifact Registry Writer, Logs Writer, and Cloud Build Editor for the build identity. [Required Cloud Build deployment roles](https://cloud.google.com/build/docs/deploying-builds/deploy-cloud-run#required_iam_permissions)

```bash
for ROLE in \
  roles/run.admin \
  roles/storage.admin \
  roles/artifactregistry.writer \
  roles/logging.logWriter \
  roles/cloudbuild.builds.editor
do
  gcloud projects add-iam-policy-binding "$PROJECT_ID" \
    --member="serviceAccount:${BUILD_SA_EMAIL}" \
    --role="$ROLE"
done
```

Allow the build identity to attach the runtime identity to the Cloud Run service:

```bash
gcloud iam service-accounts add-iam-policy-binding "$RUNTIME_SA_EMAIL" \
  --project="$PROJECT_ID" \
  --member="serviceAccount:${BUILD_SA_EMAIL}" \
  --role="roles/iam.serviceAccountUser"
```

The Service Account User role supplies `iam.serviceAccounts.actAs`, which is required to attach a service account to a resource. [Service account permissions](https://cloud.google.com/iam/docs/service-account-permissions)

Allow your signed-in account to submit builds and use the build identity:

```bash
gcloud projects add-iam-policy-binding "$PROJECT_ID" \
  --member="user:${DEPLOYER_ACCOUNT}" \
  --role="roles/cloudbuild.builds.editor"

gcloud iam service-accounts add-iam-policy-binding "$BUILD_SA_EMAIL" \
  --project="$PROJECT_ID" \
  --member="user:${DEPLOYER_ACCOUNT}" \
  --role="roles/iam.serviceAccountUser"
```

If `DEPLOYER_ACCOUNT` is a group, workforce identity, or service account rather than a Google user, use the matching IAM member type instead of `user:`.

## Step 10: Add the Cloud Build pipeline

Create `cloudbuild.yaml`:

```yaml
steps:
  - id: build
    name: gcr.io/cloud-builders/docker
    args:
      - build
      - --tag
      - ${_REGION}-docker.pkg.dev/$PROJECT_ID/${_REPOSITORY}/${_SERVICE_NAME}:$BUILD_ID
      - .

  - id: push
    name: gcr.io/cloud-builders/docker
    args:
      - push
      - ${_REGION}-docker.pkg.dev/$PROJECT_ID/${_REPOSITORY}/${_SERVICE_NAME}:$BUILD_ID

  - id: deploy
    name: gcr.io/google.com/cloudsdktool/cloud-sdk
    entrypoint: gcloud
    args:
      - run
      - deploy
      - ${_SERVICE_NAME}
      - --image
      - ${_REGION}-docker.pkg.dev/$PROJECT_ID/${_REPOSITORY}/${_SERVICE_NAME}:$BUILD_ID
      - --project
      - $PROJECT_ID
      - --region
      - ${_REGION}
      - --service-account
      - cloud-run-nextjs@$PROJECT_ID.iam.gserviceaccount.com
      - --no-invoker-iam-check
      - --quiet

images:
  - ${_REGION}-docker.pkg.dev/$PROJECT_ID/${_REPOSITORY}/${_SERVICE_NAME}:$BUILD_ID

substitutions:
  _REGION: us-central1
  _REPOSITORY: nextjs-images
  _SERVICE_NAME: nextjs-app

options:
  logging: CLOUD_LOGGING_ONLY
```

Cloud Build provides `$PROJECT_ID` and `$BUILD_ID` automatically. User substitutions must begin with an underscore, so this file uses `${_REGION}`, `${_REPOSITORY}`, and `${_SERVICE_NAME}`. [Cloud Build substitutions](https://cloud.google.com/build/docs/configuring-builds/substitute-variable-values)

The explicit push step uploads the image before the deploy step. The `images` entry records the image in the build results. This follows Google's documented build, push, and deploy pattern. [Cloud Build container images](https://cloud.google.com/build/docs/building/build-containers) · [Cloud Build to Cloud Run](https://cloud.google.com/build/docs/deploying-builds/deploy-cloud-run)

`CLOUD_LOGGING_ONLY` is required here because the next step runs the build with a user-managed service account; user-managed build identities cannot use a Google-owned build log bucket. [User-managed Cloud Build service accounts](https://cloud.google.com/build/docs/securing-builds/configure-user-specified-service-accounts)

If you changed the runtime service-account name, update `cloud-run-nextjs@$PROJECT_ID.iam.gserviceaccount.com` in the YAML.

## Step 11: Build and deploy

Submit the current directory to Cloud Build and override the example substitutions with your chosen values:

```bash
gcloud builds submit . \
  --project="$PROJECT_ID" \
  --region="$REGION" \
  --config=cloudbuild.yaml \
  --service-account="projects/${PROJECT_ID}/serviceAccounts/${BUILD_SA_EMAIL}" \
  --substitutions="_REGION=${REGION},_REPOSITORY=${REPOSITORY},_SERVICE_NAME=${SERVICE_NAME}"
```

The build performs three operations in order:

1. Builds `REGION-docker.pkg.dev/PROJECT_ID/REPOSITORY/SERVICE_NAME:BUILD_ID`.
2. Pushes that immutable build-specific tag to Artifact Registry.
3. Deploys it as a new Cloud Run revision.

Cloud Run revisions are immutable. When a tag is deployed, Cloud Run resolves it to a digest so that revision continues serving the same image. [Deploying Cloud Run container images](https://cloud.google.com/run/docs/deploying)

## Step 12: Verify the deployment

Get the stable service URL:

```bash
export SERVICE_URL="$(gcloud run services describe "$SERVICE_NAME" \
  --project="$PROJECT_ID" \
  --region="$REGION" \
  --format='value(status.url)')"

echo "$SERVICE_URL"
curl --fail --show-error --location "$SERVICE_URL"
```

A Cloud Run service keeps its stable `run.app` URL as new revisions are deployed. [Managing Cloud Run services](https://cloud.google.com/run/docs/managing/services)

Check which image and runtime identity are active:

```bash
gcloud run services describe "$SERVICE_NAME" \
  --project="$PROJECT_ID" \
  --region="$REGION" \
  --format='yaml(status.url,status.latestReadyRevisionName,spec.template.spec.serviceAccountName,spec.template.spec.containers[0].image)'
```

### Keep the service private instead

Cloud Run services are private by default. For a private first deployment, remove `--no-invoker-iam-check` from `cloudbuild.yaml`. To make the service private after it has already been public, remove that flag from the pipeline and re-enable the check explicitly:

```bash
gcloud run services update "$SERVICE_NAME" \
  --project="$PROJECT_ID" \
  --region="$REGION" \
  --invoker-iam-check

gcloud run services add-iam-policy-binding "$SERVICE_NAME" \
  --project="$PROJECT_ID" \
  --region="$REGION" \
  --member="user:${DEPLOYER_ACCOUNT}" \
  --role="roles/run.invoker"
```

Test the private service with an identity token:

```bash
curl --fail --show-error \
  --header "Authorization: Bearer $(gcloud auth print-identity-token)" \
  "$SERVICE_URL"
```

For a public service, Google currently recommends disabling the Invoker IAM check with `--no-invoker-iam-check`. [Cloud Run authentication overview](https://cloud.google.com/run/docs/authenticating/overview) · [public access](https://cloud.google.com/run/docs/authenticating/public) · [testing private services](https://cloud.google.com/run/docs/authenticating/developers)

## Step 13: Deploy an update

Commit and test the application change, then run the same build command:

```bash
gcloud builds submit . \
  --project="$PROJECT_ID" \
  --region="$REGION" \
  --config=cloudbuild.yaml \
  --service-account="projects/${PROJECT_ID}/serviceAccounts/${BUILD_SA_EMAIL}" \
  --substitutions="_REGION=${REGION},_REPOSITORY=${REPOSITORY},_SERVICE_NAME=${SERVICE_NAME}"
```

Each build gets a different `$BUILD_ID`, so the pipeline never overwrites a `latest` tag. Cloud Run creates a new revision and sends traffic to it after deployment succeeds.

To roll back, list the revisions and direct all traffic to a known-good one:

```bash
gcloud run revisions list \
  --service="$SERVICE_NAME" \
  --project="$PROJECT_ID" \
  --region="$REGION"

gcloud run services update-traffic "$SERVICE_NAME" \
  --project="$PROJECT_ID" \
  --region="$REGION" \
  --to-revisions="REVISION_NAME=100"
```

Replace `REVISION_NAME` before running the second command. Cloud Run supports rollback and percentage-based traffic migration between revisions. [Cloud Run rollbacks and traffic migration](https://cloud.google.com/run/docs/rollouts-rollbacks-traffic-migration)

## Step 14: Configure environment variables and secrets

### Non-secret runtime configuration

Use `--update-env-vars` for non-sensitive server-side configuration:

```bash
gcloud run services update "$SERVICE_NAME" \
  --project="$PROJECT_ID" \
  --region="$REGION" \
  --update-env-vars="APP_ENV=production"
```

Avoid `--set-env-vars` unless you intend to replace the entire existing set; Google documents that it removes variables not included in the new list. [Cloud Run environment variables](https://cloud.google.com/run/docs/configuring/services/environment-variables)

`NEXT_PUBLIC_*` values are different: Next.js embeds them into browser JavaScript during `next build`, so changing them at Cloud Run runtime does not change an already built client bundle. Supply those non-secret values during the Docker build when your application needs them. Never put secrets in a `NEXT_PUBLIC_*` variable. [Next.js environment variables](https://nextjs.org/docs/app/guides/environment-variables)

### Secrets

Use Secret Manager for API keys, database passwords, and other credentials. Google recommends Secret Manager rather than plain Cloud Run environment variables for sensitive values. [Cloud Run secrets](https://cloud.google.com/run/docs/configuring/services/secrets)

```bash
gcloud services enable secretmanager.googleapis.com

gcloud secrets create API_KEY \
  --project="$PROJECT_ID" \
  --replication-policy=automatic

# Type the secret value, then press Ctrl+D. It is not stored in shell history.
gcloud secrets versions add API_KEY \
  --project="$PROJECT_ID" \
  --data-file=-

gcloud secrets add-iam-policy-binding API_KEY \
  --project="$PROJECT_ID" \
  --member="serviceAccount:${RUNTIME_SA_EMAIL}" \
  --role="roles/secretmanager.secretAccessor"

gcloud run services update "$SERVICE_NAME" \
  --project="$PROJECT_ID" \
  --region="$REGION" \
  --update-secrets="API_KEY=API_KEY:1"
```

Pin an explicit secret version for an environment variable. Update the service to a newer version when you rotate it.

## Troubleshooting

### The build failed

List recent builds and inspect the failed build:

```bash
gcloud builds list --project="$PROJECT_ID" --region="$REGION" --limit=10
gcloud builds describe BUILD_ID --project="$PROJECT_ID" --region="$REGION"
```

Cloud Build exposes status, step results, artifacts, and a log URL through the build result. [Viewing Cloud Build results](https://cloud.google.com/build/docs/view-build-results)

Common causes:

- `npm ci` fails: `package.json` and `package-lock.json` disagree. Run `npm install` locally, test, and commit the updated lockfile.
- `.next/standalone` is missing: confirm `output: 'standalone'` is in the active Next.js config and `npm run build` succeeds.
- Artifact Registry returns `PERMISSION_DENIED`: confirm the repository exists in `REGION` and the build account has `roles/artifactregistry.writer`.
- A substitution is missing: pass all three `_REGION`, `_REPOSITORY`, and `_SERVICE_NAME` values exactly as shown.

### The container did not start or did not listen on `PORT`

Read Cloud Run logs:

```bash
gcloud run services logs read "$SERVICE_NAME" \
  --project="$PROJECT_ID" \
  --region="$REGION" \
  --limit=50
```

Cloud Run automatically sends request, container, and system logs to Cloud Logging. [Cloud Run logging](https://cloud.google.com/run/docs/logging)

Check that the image starts with `node server.js`, listens on `0.0.0.0`, and uses the injected `PORT`. Cloud Run also requires a Linux 64-bit image; building with Cloud Build avoids common ARM-laptop architecture mismatches. [Cloud Run troubleshooting](https://cloud.google.com/run/docs/troubleshooting)

### The service returns `403 Forbidden`

The service is private or an organization policy blocked unauthenticated access. Either:

- Grant the caller `roles/run.invoker` and send an identity token, as shown in the private-service section; or
- If policy permits a public website, deploy with `--no-invoker-iam-check`.

[Cloud Run public access](https://cloud.google.com/run/docs/authenticating/public)

### The deployed page is stale

Confirm the latest ready revision and image:

```bash
gcloud run services describe "$SERVICE_NAME" \
  --project="$PROJECT_ID" \
  --region="$REGION" \
  --format='yaml(status.latestReadyRevisionName,status.traffic,spec.template.spec.containers[0].image)'
```

If you previously configured a traffic split, a new revision might not receive all traffic. Send traffic to the latest revision:

```bash
gcloud run services update-traffic "$SERVICE_NAME" \
  --project="$PROJECT_ID" \
  --region="$REGION" \
  --to-latest
```

### ISR and cache behavior across instances

Cloud Run's writable filesystem is in-memory and does not persist after an instance stops. Next.js also keeps its default server cache on each instance, so applications that rely on ISR or on-demand revalidation can temporarily return different cached content from different instances. If that consistency matters for your application, configure a shared Next.js cache and tag coordination rather than relying on the container filesystem. [Next.js self-hosting and cache coordination](https://nextjs.org/docs/app/guides/self-hosting) · [Cloud Run filesystem behavior](https://cloud.google.com/run/docs/container-contract#file_system_access)

## Production security checklist

- Keep the Cloud Run service private unless it is intentionally a public website or API.
- Keep `.env*`, credentials, and service-account keys out of Git and the Docker build context.
- Use a dedicated Cloud Run runtime service account and grant it only the APIs the application actually calls.
- Use Secret Manager for credentials; do not pass secrets as Docker build arguments.
- Keep the build identity separate from the runtime identity.
- The tutorial follows Google's documented project-level role baseline so the first deployment can create the service. After the service exists, review the build account's permissions and scope them to the repository, service, and source/log buckets where your organization supports resource-level grants or custom roles.
- Regularly rebuild with a supported, patched Node.js LTS base image.
- Treat repository write access as deployment privilege when adding automatic build triggers: a contributor who can modify build configuration may be able to use the trigger's service-account permissions. Google documents this privilege boundary for Cloud Build triggers. [Cloud Build service-account security](https://cloud.google.com/build/docs/cloud-build-service-account#build_time_privileges_of_triggers)

## Control storage cost with an Artifact Registry cleanup policy

Build-ID tags intentionally accumulate. Artifact Registry cleanup policies can delete old images while retaining a recent recovery window, and Google recommends testing policies in dry-run mode first. [Artifact Registry cleanup policies](https://cloud.google.com/artifact-registry/docs/repositories/cleanup-policy)

Create `cleanup-policy.json` locally:

```json
[
  {
    "name": "delete-images-older-than-30-days",
    "action": { "type": "Delete" },
    "condition": {
      "tagState": "any",
      "olderThan": "30d"
    }
  },
  {
    "name": "keep-most-recent-10",
    "action": { "type": "Keep" },
    "mostRecentVersions": {
      "keepCount": 10
    }
  }
]
```

Preview the policy:

```bash
gcloud artifacts repositories set-cleanup-policies "$REPOSITORY" \
  --project="$PROJECT_ID" \
  --location="$REGION" \
  --policy=cleanup-policy.json \
  --dry-run
```

After reviewing the dry-run audit results, activate it by replacing `--dry-run` with `--no-dry-run`. Cleanup actions are asynchronous and may take approximately one day to appear.

Cloud Run scales an idle service to zero instances by default, but Artifact Registry images and retained logs still consume storage. Do not configure minimum instances unless the latency tradeoff is worth the ongoing cost. [Cloud Run autoscaling](https://cloud.google.com/run/docs/about-instance-autoscaling)

## Remove the tutorial resources

These commands are destructive. Confirm `PROJECT_ID`, `REGION`, `REPOSITORY`, and `SERVICE_NAME` before running them. Deleting a Cloud Run service permanently deletes its revisions but does not delete its Artifact Registry images. [Cloud Run service deletion](https://cloud.google.com/run/docs/managing/services#delete_services)

```bash
gcloud run services delete "$SERVICE_NAME" \
  --project="$PROJECT_ID" \
  --region="$REGION"

gcloud artifacts repositories delete "$REPOSITORY" \
  --project="$PROJECT_ID" \
  --location="$REGION"

gcloud iam service-accounts delete "$BUILD_SA_EMAIL" \
  --project="$PROJECT_ID"

gcloud iam service-accounts delete "$RUNTIME_SA_EMAIL" \
  --project="$PROJECT_ID"
```

Deleting the repository removes all of its images; copy anything you need to keep first. Artifact Registry deletion is not a dependable recovery mechanism. [Deleting Artifact Registry repositories](https://cloud.google.com/artifact-registry/docs/repositories/delete-repos)

If you granted your user `roles/cloudbuild.builds.editor` only for this tutorial, remove that binding after cleanup:

```bash
gcloud projects remove-iam-policy-binding "$PROJECT_ID" \
  --member="user:${DEPLOYER_ACCOUNT}" \
  --role="roles/cloudbuild.builds.editor"
```

Do not remove the binding if it existed before this tutorial or is still required for other builds.

## Official references

- [Next.js standalone output](https://nextjs.org/docs/app/api-reference/config/next-config-js/output)
- [Official Next.js Docker example](https://github.com/vercel/next.js/tree/canary/examples/with-docker)
- [Build and push a Docker image with Cloud Build](https://cloud.google.com/build/docs/build-push-docker-image)
- [Deploy to Cloud Run using Cloud Build](https://cloud.google.com/build/docs/deploying-builds/deploy-cloud-run)
- [Create Artifact Registry repositories](https://cloud.google.com/artifact-registry/docs/repositories/create-repos)
- [Deploy container images to Cloud Run](https://cloud.google.com/run/docs/deploying)
- [Cloud Run container runtime contract](https://cloud.google.com/run/docs/container-contract)
- [Configure user-managed Cloud Build service accounts](https://cloud.google.com/build/docs/securing-builds/configure-user-specified-service-accounts)
