import React from 'react'
import { Controller } from 'react-hook-form'
import { Editor } from '@tinymce/tinymce-react'

function RTE({label , namee , control , defaultvalue = ""}) {
  return (
    <div>
        {label && <h2>{label}</h2>}
   <Controller
   name = {namee || "description"}
   control={control}
   render={({field : {onchange}}) => (
    <Editor 
    apiKey={import.meta.env.VITE_TINYMCE_API_KEY}
    defaultvalue={defaultvalue}
     init = {{
            initialValue : defaultvalue,
            height : 500, 
            menubar: true,
            plugins: [
                "image",
                "advlist",
                "autolink",
                "lists",
                "link",
                "image",
                "charmap",
                "preview",
                "anchor",
                "searchreplace",
                "visualblocks",
                "code",
                "fullscreen",
                "insertdatetime",
                "media",
                "table",
                "code",
                "help",
                "wordcount",
                "anchor",
            ],
            toolbar:
            "undo redo | blocks | image | bold italic forecolor | alignleft aligncenter bold italic forecolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent |removeformat | help",
            content_style: "body { font-family:Helvetica,Arial,sans-serif; font-size:14px }"

        }}
onEditorChange={onchange}
    />
   )}
   />
   </div>

   
  )
}

export default RTE