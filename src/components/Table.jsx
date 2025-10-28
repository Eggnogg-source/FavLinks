

function TableHeader() {
    return (
        <thead className="table-header">
        <tr>
            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">Name</th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">URL</th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">Actions</th>
        </tr>
        </thead>
    )
}

function TableBody(props) {
    if (props.linkData.length === 0) {
        return (
            <tbody>
                <tr>
                    <td colSpan="3" className="px-6 py-16 text-center">
                        <div className="flex flex-col items-center">
                            <div className="w-20 h-20 bg-gray-800/50 rounded-full flex items-center justify-center mb-6 burgundy-border">
                                <svg className="w-10 h-10 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                                </svg>
                            </div>
                            <p className="text-gray-300 text-lg font-medium mb-2">No links yet</p>
                            <p className="text-gray-500 text-sm">Add your first favorite link below!</p>
                        </div>
                    </td>
                </tr>
            </tbody>
        );
    }

    const rows = props.linkData.map((row, index) => {
        return (
            <tr key={index} className="table-row">
                <td className="table-cell table-cell-name">{row.name}</td>
                <td className="table-cell">
                    <a href={row.URL} target="_blank" rel="noopener noreferrer" className="table-cell-url">
                        {row.URL}
                    </a>
                </td>
                <td className="table-cell">
                    <button 
                        onClick={() => props.removeLink(index)}
                        className="btn-burgundy"
                    >
                        <span className="flex items-center">
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                            Remove
                        </span>
                    </button>
                </td>
            </tr>
        )
    });
    return <tbody className="bg-gray-800/40">{rows}</tbody>;
}

function Table(props) {
    return (
        <div className="table-dark">
            <table className="min-w-full divide-y divide-gray-700/50">
                <TableHeader />
                <TableBody linkData={props.linkData} removeLink={props.removeLink} />
            </table>
        </div>
    )
}

export default Table;