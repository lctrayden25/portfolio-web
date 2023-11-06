"use client";
import CreateProjectForm from "@/components/form/CreateProjectForm";
import AnimateWrapper from "@/components/animation/AnimateWrapper";
import React from "react";
import { withAuth } from "@/lib/frontend/AuthWrapper";

const UpdateProject = () => {
	return (
		<AnimateWrapper>
			<CreateProjectForm isUpdate={true} />
		</AnimateWrapper>
	);
};

export default withAuth(UpdateProject);
