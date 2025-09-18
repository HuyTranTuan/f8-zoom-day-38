import PropTypes from "prop-types";
import { useEffect, useState } from "react";

function DataFetcher({ url, children }) {
    const [data, setData] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        try {
            setLoading(true);
            const fetchData = async () => {
                const resquest = await fetch(url, {
                    method: "GET",
                    headers: {
                        "Content-Types": "application/json",
                    }
                })

                if (!resquest.ok) {
                    throw new Error(`HTTP error: ${resquest.status}`);
                }

                const response = await resquest.json();
                setData(response);
            }

            fetchData()
            setLoading(false);
        } catch (error) {
            setError(error);
        }
    }, [url])

    const renderComponent = children({ data, loading, error });
    return renderComponent;
}

DataFetcher.proptypes = {
    url: PropTypes.string.isRequired,
    children: PropTypes.func.isRequired,
}

export default DataFetcher;