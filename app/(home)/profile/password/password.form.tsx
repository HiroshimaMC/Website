"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@lib/components/form/button";
import { Input } from "@lib/components/form/input";
import { Label } from "@lib/components/form/label";
import { useLoadingStore } from "@lib/stores/loading";
import { ReactElement } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { tw } from "typewind";
import { PasswordPayload, PasswordSchema } from "./password.type";

export const PasswordForm = (): ReactElement => {
  const [turnOffLoading, turnOnLoading] = useLoadingStore((state) => [state.turnOffLoading, state.turnOnLoading]);
  const { register, handleSubmit, formState: { errors } } = useForm<PasswordPayload>({
    resolver: zodResolver(PasswordSchema)
  });

  const onSubmit: SubmitHandler<PasswordPayload> = (data): void => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={tw.grid.gap_8}>
      <Label htmlFor="oldPassword" label="Ancien mot de passe" error={errors.oldPassword?.message}>
        <Input
          type="password"
          id="oldPassword"
          placeholder="Ancien mot de passe"
          {...register("oldPassword")} />
      </Label>

      <Label htmlFor="newPassword" label="Nouveau mot de passe" error={errors.newPassword?.message}>
        <Input
          type="password"
          id="newPassword"
          placeholder="Nouveau mot de passe"
          {...register("newPassword")} />
      </Label>

      <Label htmlFor="confirmNewPassword" label="Confirmer le mot de passe" error={errors.confirmNewPassword?.message}>
        <Input
          type="password"
          id="confirmNewPassword"
          placeholder="Confirmer le mot de passe"
          {...register("confirmNewPassword")} />
      </Label>

      <Button size="full">Mettre à jour</Button>
    </form>
  );
};