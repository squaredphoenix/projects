import { NextRequest, NextResponse } from 'next/server';
import { getApplications, createApplication } from '@/lib/applications';
import { Application } from '@/types/application';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const applications = getApplications();
    return NextResponse.json(applications);
  } catch (error) {
    console.error('GET /api/applications error:', error);
    return NextResponse.json({ error: 'Failed to load applications' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Omit<Application, 'id'>;

    if (!body.companyName?.trim()) {
      return NextResponse.json({ error: 'Company name is required' }, { status: 400 });
    }
    if (!body.roleTitle?.trim()) {
      return NextResponse.json({ error: 'Role title is required' }, { status: 400 });
    }
    if (!body.status) {
      return NextResponse.json({ error: 'Status is required' }, { status: 400 });
    }

    const newApp = createApplication({
      companyName: body.companyName.trim(),
      roleTitle: body.roleTitle.trim(),
      location: body.location?.trim() ?? '',
      status: body.status,
      applicationDate: body.applicationDate ?? new Date().toISOString().split('T')[0],
    });

    return NextResponse.json(newApp, { status: 201 });
  } catch (error) {
    console.error('POST /api/applications error:', error);
    return NextResponse.json({ error: 'Failed to create application' }, { status: 500 });
  }
}
