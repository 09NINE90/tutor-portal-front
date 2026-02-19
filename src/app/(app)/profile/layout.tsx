import React from "react";

export const metadata = {
    title: "Профиль"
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