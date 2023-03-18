"use client";
import { Button } from "@lib/components/form/button";
import { ReactElement } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { tw } from "typewind";
import { LoginBody, LoginSchema } from "./login.type";
import { Input } from "@lib/components/form/input";
import { Label } from "@lib/components/form/label";

export const LoginForm = (): ReactElement => {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginBody>({
    resolver: zodResolver(LoginSchema)
  });

  const onSubmit: SubmitHandler<LoginBody> = (data) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={tw.w_full.grid.gap_8}>
      <Label htmlFor="email" label="Adresse email" error={errors.email}>
        <Input
          type="email"
          id="email"
          placeholder="Adresse email"
          {...register("email")} />
      </Label>

      <Label htmlFor="password" label="Mot de passe" error={errors.password}>
        <Input
          type="password"
          id="password"
          placeholder="Mot de passe"
          {...register("password")} />
      </Label>

      <Button size="full">Se connecter</Button>
    </form>
  );
};