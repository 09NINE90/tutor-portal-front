'use client';

import { Box, Card, Skeleton, Stack } from "@mui/material";
import React from "react";

const TestSkeleton = () => {
    return (
        <Box sx={{ maxWidth: 900, mx: 'auto', px: { xs: 2, md: 4 } }}>
            <Card sx={{ p: 4, mb: 3 }}>
                <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3, justifyContent: "space-between" }}>
                    <Skeleton variant="text" width="60%" height={40} />
                    <Skeleton variant="rounded" width={80} height={36} />
                </Stack>

                <Skeleton
                    variant="rounded"
                    width="100%"
                    height={100}
                    sx={{ borderRadius: 1, mb: 3 }}
                />
            </Card>

            <Stack spacing={3}>
                {[1, 2, 3].map((item) => (
                    <Card key={item} sx={{ p: 3 }}>
                        <Stack spacing={2}>
                            <Stack
                                direction="row"
                                justifyContent="space-between"
                                alignItems="center"
                                flexWrap="wrap"
                                gap={1}
                            >
                                <Skeleton variant="text" width="30%" height={32} />
                                <Stack direction="row" spacing={1}>
                                    <Skeleton variant="rounded" width={80} height={28} />
                                    <Skeleton variant="rounded" width={80} height={28} />
                                </Stack>
                            </Stack>

                            <Skeleton variant="text" width="90%" height={24} />
                            <Skeleton variant="text" width="60%" height={24} />

                            <Skeleton variant="text" width="100%" height={1} />

                            <Box sx={{ mt: 2 }}>
                                {[1, 2, 3, 4].map((option) => (
                                    <Stack
                                        key={option}
                                        direction="row"
                                        alignItems="center"
                                        spacing={1}
                                        sx={{ mb: 2 }}
                                    >
                                        <Skeleton variant="circular" width={20} height={20} />
                                        <Skeleton variant="text" width="70%" height={24} />
                                    </Stack>
                                ))}
                            </Box>
                        </Stack>
                    </Card>
                ))}
            </Stack>

            <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={2}
                justifyContent="flex-end"
                sx={{ mt: 4, mb: 4 }}
            >
                <Skeleton variant="rounded" width={120} height={40} />
                <Skeleton variant="rounded" width={140} height={40} />
            </Stack>
        </Box>
    );
};

export default TestSkeleton;