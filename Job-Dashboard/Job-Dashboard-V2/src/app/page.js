import Link from "next/link";

export default function Home() {
	return (
		<div>
			<h1>Welcome to Job Tracker Dashboard</h1>
			<p>Select a section to get started:</p>
			<Link href="/dashboard/overview">Go to Overview</Link>
		</div>
	);
}
