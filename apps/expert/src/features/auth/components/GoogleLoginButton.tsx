"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Button } from "@mantine/core";
import {
  useGoogleLogin,
  type UseGoogleLoginOptions,
} from "../hooks/useGoogleLogin";

export interface GoogleLoginButtonProps extends UseGoogleLoginOptions {
  text?: string;
  className?: string;
  disabled?: boolean;
}

/**
 * GoogleLoginButton component for Expert Portal.
 * Renders a Mantine pill button for Google OAuth sign-in with loading state.
 *
 * @param props - Google OAuth callback and button display props
 * @returns Mantine button element
 */
export const GoogleLoginButton: React.FC<GoogleLoginButtonProps> = ({
  callback_url,
  callbackUrl,
  onError,
  text = "Sign in with Google",
  className,
  disabled = false,
}) => {
  const [isRedirecting, setIsRedirecting] = useState(false);
  const { handleGoogleLogin } = useGoogleLogin({
    callback_url: callback_url || callbackUrl,
    onError: (err) => {
      setIsRedirecting(false);
      onError?.(err);
    },
  });

  const handleClick = () => {
    setIsRedirecting(true);
    handleGoogleLogin();
  };

  return (
    <Button
      type="button"
      variant="default"
      size="md"
      radius="xl"
      fullWidth
      loading={isRedirecting}
      disabled={disabled || isRedirecting}
      onClick={handleClick}
      className={className}
      leftSection={
        <Image
          src="/images/google-color-svgrepo-com.svg"
          alt="Google"
          height={18}
          width={18}
        />
      }
    >
      {text}
    </Button>
  );
};

export default GoogleLoginButton;
