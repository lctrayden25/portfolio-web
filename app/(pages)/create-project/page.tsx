"use client";
import CreateProjectForm from "@/components/form/CreateProjectForm";
import AnimateWrapper from "@/components/animation/AnimateWrapper";
import React from "react";
import { withAuth } from "@/lib/frontend/AuthWrapper";

const CreateProject = () => {
	return (
		<AnimateWrapper>
			<CreateProjectForm />
		</AnimateWrapper>
	);
};

export default withAuth(CreateProject);
