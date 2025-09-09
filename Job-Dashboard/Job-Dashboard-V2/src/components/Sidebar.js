"use client";

import React from "react";
import Link from "next/link";
import { FaTachometerAlt, FaBriefcase, FaChartLine, FaRegCalendarAlt } from "react-icons/fa";
import styles from './Sidebar.module.css';

const Sidebar = () => {
  return (
    <div className={styles.sidebar}>
      <nav className={styles.nav}>
        <div className={styles.navItem}>
          <Link href="/dashboard/overview" className={styles.link}>
            <FaTachometerAlt /> Overview
          </Link>
        </div>
        <div className={styles.navItem}>
          <Link href="/dashboard/job-management" className={styles.link}>
            <FaBriefcase /> Job Management
          </Link>
        </div>
        <div className={styles.navItem}>
          <Link href="/dashboard/interview-management" className={styles.link}>
            <FaRegCalendarAlt /> Interview Management
          </Link>
        </div>
        <div className={styles.navItem}>
          <Link href="/dashboard/insights-reports" className={styles.link}>
            <FaChartLine /> Insights & Reports
          </Link>
        </div>
      </nav>
    </div>
  );
};

export default Sidebar;
