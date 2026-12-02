import { NextResponse } from "next/server";
import { z } from "zod";
import type { ApiResponse } from "@/types/api.types";

export interface DemoSubmissionItem {
  id: string;
  fullName: string;
  email: string;
  role: string;
  notes: string;
  createdAt: string;
}

const createDemoItemSchema = z.object({
  fullName: z.string().trim().min(2),
  email: z.string().trim().email(),
  role: z.enum(["frontend", "backend", "fullstack", "designer"]),
  notes: z.string().trim().max(500).optional().default(""),
});

const INITIAL_ITEMS: DemoSubmissionItem[] = [
  {
    id: "demo-1",
    fullName: "Ada Lovelace",
    email: "ada@example.com",
    role: "fullstack",
    notes: "Pre-seeded starter record served via Axios + TanStack Query.",
    createdAt: "2026-01-15T10:00:00.000Z",
  },
];

const demoStore: DemoSubmissionItem[] = [...INITIAL_ITEMS];

export async function GET(): Promise<NextResponse<ApiResponse<DemoSubmissionItem[]>>> {
  return NextResponse.json({
    success: true,
    data: demoStore,
  });
}

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = createDemoItemSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          statusCode: 400,
          code: "VALIDATION_ERROR",
          message: "Please check your form inputs and try again.",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const newItem: DemoSubmissionItem = {
      id: `demo-${Date.now()}`,
      fullName: parsed.data.fullName,
      email: parsed.data.email,
      role: parsed.data.role,
      notes: parsed.data.notes,
      createdAt: new Date().toISOString(),
    };

    demoStore.unshift(newItem);

    const response: ApiResponse<DemoSubmissionItem> = {
      success: true,
      message: "Submission saved successfully.",
      data: newItem,
    };

    return NextResponse.json(response, { status: 201 });
  } catch {
    return NextResponse.json(
      {
        statusCode: 400,
        code: "INVALID_JSON",
        message: "Malformed JSON request body.",
      },
      { status: 400 },
    );
  }
}
