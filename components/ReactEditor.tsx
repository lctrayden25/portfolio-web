import React from "react";
import { Editor } from "react-draft-wysiwyg";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";

const ReactEditor = () => {
	return (
		<div className="rounded-lg">
			<Editor />
		</div>
	);
};

export default ReactEditor;
