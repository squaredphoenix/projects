import { React, forwardRef, useState, useEffect } from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart, ArcElement, Tooltip, Legend } from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";

Chart.register(ArcElement, Tooltip, Legend, ChartDataLabels);

const JobTrackerCard = forwardRef((props, ref) => {
    const [jobs, setJobs] = useState([]);
    const [applied, setApplied] = useState(0);
    const [rejected, setRejected] = useState(0);
    const [interviews, setInterviews] = useState(0);
    const [accepted, setAccepted] = useState(0);

    useEffect(() => {
        setJobs(props.jobs || []);
    }, [props.jobs]);

    useEffect(() => {
        let appliedCount = 0;
        let rejectedCount = 0;
        let interviewsCount = 0;
        let acceptedCount = 0;

        // Calculate counts based on the jobs array
        jobs.forEach((job) => {
            if (job.status === "Applied") {
                appliedCount++;
            } else if (job.status === "Rejected") {
                rejectedCount++;
            } else if (job.status === "Interview") {
                interviewsCount++;
            } else if (job.status === "Accepted") {
                acceptedCount++;
            }
        });

        // Set the state values after the loop finishes
        setApplied(appliedCount);
        setRejected(rejectedCount);
        setInterviews(interviewsCount);
        setAccepted(acceptedCount);
    }, [jobs]);

    // Original data and labels
    const rawData = [applied, rejected, interviews, accepted]; // Example with a zero for Rejected
    const rawLabels = ["Applied", "Rejected", "Interviews", "Accepted"];
    const backgroundColors = ["#007bff", "#dc3545", "#17a2b8", "#28a745"]; // Original colors

    // Filter data for the chart, excluding zero values
    const filteredData = rawData.filter((value) => value !== 0);
    const filteredColors = backgroundColors.filter((_, index) => rawData[index] !== 0);

    const data = {
        labels: rawLabels, // Only non-zero labels
        datasets: [
            {
                label: "Job Application Stats",
                data: filteredData, // Only non-zero data
                backgroundColor: filteredColors, // Only colors for non-zero data
                hoverBackgroundColor: filteredColors,
                borderWidth: 1,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "60%",
        layout: {
            padding: {
                top: 0,
                bottom: 0,
                left: 0,
                right: 0,
            },
        },
        plugins: {
            legend: {
                display: true,
                position: "right",
                labels: {
                    boxWidth: 10,
                    padding: 10,
                    generateLabels: (chart) => {
                        return chart.data.labels.map((label, index) => ({
                            text: label,
                            fillStyle: backgroundColors[index], // Keep original colors
                            hidden: false, // Ensure labels are visible
                            index: index,
                        }));
                    },
                },
            },
            datalabels: {
                color: "black",
                formatter: (value, context) => {
                    const total = context.dataset.data.reduce((acc, val) => acc + val, 0);
                    const percentage = ((value / total) * 100).toFixed(1);
                    return `${percentage}%`;
                },
                font: {
                    weight: "bold",
                    size: 12,
                },
            },
        },
    };

    return (
        <>
            <Doughnut data={data} options={options} />
        </>
    );
});

export default JobTrackerCard;
