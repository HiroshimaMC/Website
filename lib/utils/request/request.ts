import { Method, Response } from "./request.type";
import { URLSearchParams } from "url";

interface RequestParams extends Omit<RequestInit, "method"> {
    query?: Record<string, string | string[]>
}

export const request = async<T extends object>(method: Method, url: string, config: RequestParams = {}): Promise<Response<T>> => {
  let endpoint = url;

  if (config.query) {
    const urlParams = new URLSearchParams(config.query);
    endpoint = `${endpoint}?${urlParams.toString()}`;
  }

  const response = await fetch(endpoint, { ...config, method: method.toLocaleLowerCase() });

  if (!response.ok) return { success: false };

  return {
    success: true,
    data: await response.json()
  };
};

export const baseRequest = async(method: Method, url: string, config: RequestParams = {}): Promise<Response<string>> => {
  let endpoint = url;

  if (config.query) {
    const urlParams = new URLSearchParams(config.query);
    endpoint = `${endpoint}?${urlParams.toString()}`;
  }

  const response = await fetch(endpoint, { ...config, method: method.toLocaleLowerCase() });

  if (!response.ok) return { success: false };

  return {
    success: true,
    data: await response.text()
  };
};