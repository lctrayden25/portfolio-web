"use client";
import CreateProjectForm from "@/components/form/CreateProjectForm";
import AnimateWrapper from "@/components/animation/AnimateWrapper";
import React from "react";
import { withAuth } from "@/lib/frontend/AuthWrapper";

const CreateProject = () => {
	return <CreateProjectForm />;
};

export default withAuth(CreateProject);
