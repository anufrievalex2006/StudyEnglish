import { notifications } from "@mantine/notifications";
import { AxiosError } from "axios"

export const notifyError = (e: unknown) => {
    const msg = e instanceof AxiosError
        ? (e.response?.data as {message?: string} | undefined)?.message ?? "Внутренняя ошибка сервера"
        : "Произошла непредвиденная ошибка";
    notifications.show({
        message: msg,
        color: "red",
        autoClose: 500
    });
}