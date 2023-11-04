"use client";
import CreateProjectForm from "@/components/form/CreateProjectForm";
import AnimateWrapper from "@/components/animation/AnimateWrapper";
import React from "react";

const UpdateProject = () => {
	return (
		<AnimateWrapper>
			<CreateProjectForm isUpdate={true} />
		</AnimateWrapper>
	);
};

export default UpdateProject;
