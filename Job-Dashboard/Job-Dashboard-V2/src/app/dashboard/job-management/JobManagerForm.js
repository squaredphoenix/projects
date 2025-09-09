export default function JobManagerForm() {
	return (
		<div>
			<h2>Manage Jobs</h2>
			<form>
				<input type="text" placeholder="Job Title" />
				<input type="text" placeholder="Company" />
				<button type="submit">Add Job</button>
			</form>
		</div>
	);
}
