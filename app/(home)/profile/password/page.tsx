import { ReactElement } from "react";
import { tw } from "typewind";
import { PasswordForm } from "./password.form";

const PasswordPage = (): ReactElement => {
  return (
    <div>
      <h1 className={tw.text_center.text_neutral_100.uppercase.italic.tracking_wider.font_extrabold.text_4xl.mb_10}>Changer le mot de passe</h1>

      <PasswordForm />
    </div>
  );
};

export default PasswordPage;