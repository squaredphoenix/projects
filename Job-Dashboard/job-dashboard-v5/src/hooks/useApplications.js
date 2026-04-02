import { useState, useEffect, useCallback } from "react";
import { fetchAllApplications } from "../api/jobs";

export default function useApplications() {
    const [jobs, setJobs] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    const loadApplications = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await fetchAllApplications();
            setJobs(data);
        } catch (err) {
            setError(err.message);
            setJobs([]);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        loadApplications();
    }, [loadApplications]);

    return {
        jobs,
        isLoading,
        error,
        reloadApplications: loadApplications,
    };
}
