import { NextRequest, NextResponse } from 'next/server';
import {
  getApplicationById,
  updateApplication,
  deleteApplication,
} from '@/lib/applications';
import { Application } from '@/types/application';

export const dynamic = 'force-dynamic';

export async function GET(
  _req: NextRequest,
  ctx: RouteContext<'/api/applications/[id]'>
) {
  const { id } = await ctx.params;
  const app = getApplicationById(id);
  if (!app) {
    return NextResponse.json({ error: 'Application not found' }, { status: 404 });
  }
  return NextResponse.json(app);
}

export async function PUT(
  request: NextRequest,
  ctx: RouteContext<'/api/applications/[id]'>
) {
  try {
    const { id } = await ctx.params;
    const body = (await request.json()) as Partial<Omit<Application, 'id'>>;

    if (body.companyName !== undefined && !body.companyName.trim()) {
      return NextResponse.json({ error: 'Company name cannot be empty' }, { status: 400 });
    }
    if (body.roleTitle !== undefined && !body.roleTitle.trim()) {
      return NextResponse.json({ error: 'Role title cannot be empty' }, { status: 400 });
    }

    const updated = updateApplication(id, {
      ...(body.companyName && { companyName: body.companyName.trim() }),
      ...(body.roleTitle && { roleTitle: body.roleTitle.trim() }),
      ...(body.location !== undefined && { location: body.location.trim() }),
      ...(body.status && { status: body.status }),
      ...(body.applicationDate && { applicationDate: body.applicationDate }),
    });

    if (!updated) {
      return NextResponse.json({ error: 'Application not found' }, { status: 404 });
    }
    return NextResponse.json(updated);
  } catch (error) {
    console.error(`PUT /api/applications/[id] error:`, error);
    return NextResponse.json({ error: 'Failed to update application' }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  ctx: RouteContext<'/api/applications/[id]'>
) {
  const { id } = await ctx.params;
  const deleted = deleteApplication(id);
  if (!deleted) {
    return NextResponse.json({ error: 'Application not found' }, { status: 404 });
  }
  return new NextResponse(null, { status: 204 });
}
