"use client";

import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactNode, useState } from "react";

export function Providers({children}: {children: ReactNode}) {
    const [queryClient] = useState(
        () => new QueryClient({
            defaultOptions: {
                queries: {
                    staleTime: 30_000,
                    refetchOnWindowFocus: false,
                    retry: (failureCount, error) => {
                        const status = (error as {
                            response?: {
                                status?: number
                            }
                        }).response?.status;
                        if (status !== undefined && status >= 400 && status < 500)
                            return false;
                        return failureCount < 2;
                    }
                }
            }
        })
    );

    return (
        <QueryClientProvider client={queryClient}>
            <MantineProvider defaultColorScheme="light">
                <Notifications position="top-right" limit={5}></Notifications>
                {children}
            </MantineProvider>
        </QueryClientProvider>
    )
}