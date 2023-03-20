"use client";
import { Button } from "@lib/components/form/button";
import { ReactElement } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { tw } from "typewind";
import { LoginPayload, LoginSchema } from "./login.type";
import { Input } from "@lib/components/form/input";
import { Label } from "@lib/components/form/label";
import { login } from "./login.util";
import { redirect } from "next/navigation";
import { useLoadingStore } from "@lib/stores/loading";

export const LoginForm = (): ReactElement => {
  const [turnOffLoading, turnOnLoading] = useLoadingStore((state) => [state.turnOffLoading, state.turnOnLoading]);
  const { register, handleSubmit, formState: { errors }, setError } = useForm<LoginPayload>({
    resolver: zodResolver(LoginSchema)
  });

  const onSubmit: SubmitHandler<LoginPayload> = (data) => {
    turnOnLoading();

    login(data)
      .then(() => redirect("/"))
      .catch(() => {
        setError("email", { message: "Identifiants invalides" });
        setError("password", { message: "Identifiants invalides" });
      })
      .finally(() => turnOffLoading());
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={tw.w_full.grid.gap_8}>
      <Label htmlFor="email" label="Adresse email" error={errors.email?.message}>
        <Input
          type="email"
          id="email"
          placeholder="Adresse email"
          {...register("email")} />
      </Label>

      <Label htmlFor="password" label="Mot de passe" error={errors.password?.message}>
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