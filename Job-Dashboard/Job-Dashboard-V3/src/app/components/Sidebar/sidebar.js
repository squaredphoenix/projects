import React from "react";
import Link from "next/link";
import { FaTachometerAlt, FaBriefcase, FaChartLine, FaRegCalendarAlt } from "react-icons/fa";
import styles from "../../page.module.css";

const Sidebar = () => {
	return (
		<div className={styles.sidebar}>
			<nav>
				<div className={styles.link}>
					<Link href="/overview">
						<div className="d-flex justify-content-center text-center align-items-center">
							<FaTachometerAlt className="me-2" />
							Overview
						</div>
					</Link>
				</div>
				<div className={styles.link}>
					<Link href="/jobs">
						<div className="d-flex justify-content-center text-center align-items-center">
							<FaBriefcase className="me-2" />
							Job Management
						</div>
					</Link>
				</div>
				<div className={styles.link}>
					<Link href="/interviews">
						<div className="d-flex justify-content-center text-center align-items-center">
							<FaRegCalendarAlt className="me-2" />
							Interview Management
						</div>
					</Link>
				</div>
				<div className={styles.link}>
					<Link href="/insights">
						<div className="d-flex justify-content-center text-center align-items-center">
							<FaChartLine className="me-2" />
							Insights & Reports
						</div>
					</Link>
				</div>
			</nav>
		</div>
	);
};

export default Sidebar;
