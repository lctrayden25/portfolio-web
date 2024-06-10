"use client";
import CreateProjectForm from "@/components/form/CreateProjectForm";
import React from "react";
import { withAuth } from "@/lib/frontend/AuthWrapper";

const UpdateProject = () => {
	return <CreateProjectForm isUpdate={true} />;
};

export default withAuth(UpdateProject);
