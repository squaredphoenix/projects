// src/app/api/jobs/route.ts
import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { JobDataSchema } from "@/types/jobs";

const mockDbFilePath = path.join(process.cwd(), "public", "mock-data.json");

export async function POST(request: Request) {
  try {
    const incomingJobData = await request.json();

    // 1. Read file asynchronously using fs.promises
    const fileContents = await fs.readFile(mockDbFilePath, "utf8");
    const databaseJson = JSON.parse(fileContents);

    // 2. Build the new entry row
    const structuredNewJob: JobDataSchema = {
      id: `job-${Date.now()}`,
      companyName: incomingJobData.companyName || "Unknown Corp",
      roleTitle: incomingJobData.roleTitle || "Developer",
      salaryRange: {
        min: Number(incomingJobData.salaryMin) || 0,
        max: Number(incomingJobData.salaryMax) || 0,
        currency: "USD",
      },
      location: incomingJobData.location || "Remote",
      workMode: incomingJobData.workMode || "remote",
      status: incomingJobData.status || "applied",
      priority: incomingJobData.priority || "medium",
      applicationDate: new Date().toISOString().split("T")[0],
      interviewDates: [],
      tags: incomingJobData.tags
        ? incomingJobData.tags.split(",").map((t: string) => t.trim())
        : [],
    };

    if (!databaseJson.jobs) databaseJson.jobs = [];
    databaseJson.jobs.push(structuredNewJob);

    // 3. Write file back asynchronously
    await fs.writeFile(
      mockDbFilePath,
      JSON.stringify(databaseJson, null, 2),
      "utf8",
    );

    return NextResponse.json({
      success: true,
      appendedRecord: structuredNewJob,
    });
  } catch (error: any) {
    console.error("SERVER CRASH:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const {
      id,
      companyName,
      roleTitle,
      salaryMin,
      salaryMax,
      location,
      workMode,
      status,
      priority,
      tags,
    } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, error: "Missing job ID" },
        { status: 400 },
      );
    }

    const fileContents = await fs.readFile(mockDbFilePath, "utf8");
    const databaseJson = JSON.parse(fileContents);

    const jobIndex = databaseJson.jobs.findIndex((j: any) => j.id === id);
    if (jobIndex === -1) {
      return NextResponse.json(
        { success: false, error: "Job record not found" },
        { status: 404 },
      );
    }

    // Update all matching properties on the individual row
    databaseJson.jobs[jobIndex] = {
      ...databaseJson.jobs[jobIndex], // Keep unchanged properties like applicationDate and interviewDates
      companyName: companyName || databaseJson.jobs[jobIndex].companyName,
      roleTitle: roleTitle || databaseJson.jobs[jobIndex].roleTitle,
      salaryRange: {
        min: Number(salaryMin) || 0,
        max: Number(salaryMax) || 0,
        currency: "USD",
      },
      location: location || databaseJson.jobs[jobIndex].location,
      workMode: workMode || databaseJson.jobs[jobIndex].workMode,
      status: status || databaseJson.jobs[jobIndex].status,
      priority: priority || databaseJson.jobs[jobIndex].priority,
      tags: tags
        ? tags.split(",").map((t: string) => t.trim())
        : databaseJson.jobs[jobIndex].tags,
    };

    await fs.writeFile(
      mockDbFilePath,
      JSON.stringify(databaseJson, null, 2),
      "utf8",
    );
    return NextResponse.json({
      success: true,
      updatedRecord: databaseJson.jobs[jobIndex],
    });
  } catch (error: any) {
    console.error("SERVER UPDATE CRASH:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
