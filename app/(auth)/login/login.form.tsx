"use client";
import { Button } from "@lib/components/form/button";
import { ReactElement } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { tw } from "typewind";
import { LoginBody, LoginSchema } from "./login.type";
import { Input } from "@lib/components/form/input";

export const LoginForm = (): ReactElement => {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginBody>({
    resolver: zodResolver(LoginSchema)
  });

  return (
    <form onSubmit={handleSubmit(() => null)} className={tw.w_full.grid.gap_6}>
      <div>
        {errors.email && (
          <p className={tw.text_primary}>{errors.email?.message}</p>
        )}
        <Input type="email" id="email" placeholder="Adresse email" {...register("email")} className={tw.w_full} />
      </div>

      <div>
        {errors.password && (
          <p className={tw.text_primary}>{errors.password?.message}</p>
        )}
        <Input type="password" id="password" placeholder="Mot de passe" {...register("password")} className={tw.w_full} />
      </div>

      <Button size="full">Se connecter</Button>
    </form>
  );
};