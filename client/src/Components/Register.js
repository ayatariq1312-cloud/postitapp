import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { userSchemaValidation } from "../Validations/UserValidations";
import { Container } from "reactstrap";
import { Form } from "react-router-dom";
const Register = () => {
  //For form validation using react-hook-form

  const {
    register,

    handleSubmit, // Submit the form when this is called

    formState: { errors },
  } = useForm({
    resolver: yupResolver(userSchemaValidation), //Associate your Yup validation schema using the resolver
  });

  // Handle form submission

  const onSubmit = (data) => {
    console.log("Form Data", data); // You can handle the form submission here
  };
  return (
    <Container>
      <form className="div-form" onSubmit={handleSubmit(onSubmit)}></form>
    </Container>
  );
};

export default Register;
