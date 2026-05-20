
"use client";
import {FloppyDisk} from "@gravity-ui/icons";
import {
  Button,
  Description,
  FieldError,
  FieldGroup,
  Fieldset,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react";
import { redirect } from "next/navigation";


const NewUserPage = () => {

     const onSubmit =async (e) => {
    e.preventDefault();
        const formData = new FormData(e.target);
        const newUser=Object.fromEntries(formData.entries());
        console.log('new user',newUser)

     const req= await fetch('http://localhost:8000/user',{
            method:'POST',
            headers:{
                'Content-Type':'application/json'
            },
            body:JSON.stringify(newUser)
        })
        const res=await req.json()
        console.log(res)
        if (res.success) {
            alert('User created successfully!');
            redirect('/users')
        }
  };

    return (
        <div>
            <h2 className=" text-center">Create New User</h2>
            <div className=" max-w-4xl mx-auto p-4 justify-center items-center">
                 <Form className="w-full max-w-96" onSubmit={onSubmit}>
      <Fieldset>
        <Fieldset.Legend>Profile Settings</Fieldset.Legend>
        <Description>Update your profile information.</Description>
        <FieldGroup>
          <TextField
            isRequired
            name="name"
            validate={(value) => {
              if (value.length < 3) {
                return "Name must be at least 3 characters";
              }
              return null;
            }}
          >
            <Label>Name</Label>
            <Input placeholder="John Doe" />
            <FieldError />
          </TextField>
          <TextField isRequired name="email" type="email">
            <Label>Email</Label>
            <Input placeholder="john@example.com" />
            <FieldError />
          </TextField>
        
        </FieldGroup>
        <Fieldset.Actions>
          <Button type="submit">
            <FloppyDisk />
            Create User
          </Button>
          <Button type="reset" variant="secondary">
            Cancel
          </Button>
        </Fieldset.Actions>
      </Fieldset>
    </Form>
            </div>
        </div>
    );
};

export default NewUserPage;