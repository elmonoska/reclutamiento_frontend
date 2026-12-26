type InfoFieldProps = {
    label: string;
    value?: string | null;
    link?: boolean
}

export default function InfoField({ label, value, link }: InfoFieldProps) {
    return (
        <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-500 mb-1">{label}</p>
            {link && value ? (
                <a href={value} target="_blank" rel="noreferrer" className="font-medium text-blue-500 hover:text-blue-600 break-all">{value}</a>
            ) : (
                <p className="font-medium text-gray-900 wrap wrap-break-word">{value || 'No especificado'}</p>
            )}
        </div>
    );
}
