import React from "react";

export const metadata = {
    title: "Регистрация"
};

export default function AppGroupLayout({
                                           children,
                                       }: {
    children: React.ReactNode;
}) {
    return (
        <>
            {children}
        </>
    );
}