import PDFviewer from '../../components/PDFviewer';
import CvButton from '../../components/CvButton';
import { useState } from 'react';

const FuturePage = () => {
	const [isModalOpen, setIsModalOpen] = useState(false);

	return (
		<div className="flex min-h-screen flex-col items-center justify-center px-4 pb-24 pt-32 text-center">
			<h1 className="mb-4 text-4xl font-bold text-slate-900 dark:text-white">Future Page</h1>
			<p className="mb-8 max-w-md text-slate-600 dark:text-gray-300">This page is under construction. Stay tuned for updates!</p>
			<PDFviewer isOpen={isModalOpen} closeModal={() => setIsModalOpen(false)} />
			<CvButton openModal={() => setIsModalOpen(true)} />
		</div>
	);
};

export default FuturePage;
