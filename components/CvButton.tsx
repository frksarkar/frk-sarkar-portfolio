import { useState } from 'react';
import { CheckCircle2, Loader2, Eye } from 'lucide-react';

const CvButton = ({ openModal }) => {
	const [isDownloaded, setIsDownloaded] = useState(false);
	const [isViewing, setIsViewing] = useState(false);

	const handleViewClick = () => {
		setIsViewing(true);
		setTimeout(() => openModal(), 300); // Small delay to let the animation play before modal blocks the screen

		setTimeout(() => {
			setIsViewing(false);
		}, 1500); // Revert back shortly after opening
	};

	const handleDownloadClick = () => {
		setIsDownloaded(true);

		setTimeout(() => {
			setIsDownloaded(false);
		}, 3000); // Revert back to normal after 3 seconds
	};

	return (
		<>
			{/* <!-- Button Container --> */}
			<div className="mb-8 flex w-full flex-wrap items-center justify-center gap-3 sm:gap-4 xl:justify-start">
				{/* <!-- View CV Button --> */}
				<button
					onClick={handleViewClick}
					className={`group relative inline-flex h-12 min-w-[170px] items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 text-sm font-semibold shadow-lg transition-all duration-300 overflow-hidden sm:min-w-[192px] sm:text-base ${
						isViewing
							? 'scale-95 border-2 border-red-100 bg-white text-red-500 shadow-white/30'
							: 'border-2 border-transparent bg-gradient-to-r from-red-500 to-red-600 text-white shadow-red-500/30 hover:shadow-red-500/50 hover:-translate-y-1'
					}`}
				>
					{!isViewing && (
						<span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>
					)}

					{isViewing ? (
						<>
							<Loader2 className="h-5 w-5 shrink-0 animate-spin" />
							<span className="animate-in fade-in duration-300">Opening...</span>
						</>
					) : (
						<>
							<Eye className="h-5 w-5 shrink-0" />
							<span>View CV</span>
						</>
					)}
				</button>

				{/* <!-- Download CV Button --> */}
				<a
					href="/MD.Omar_Faruk_Sarkar-CV.pdf"
					download
					onClick={handleDownloadClick}
					className={`group relative inline-flex h-12 min-w-[170px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 text-sm font-semibold shadow-lg transition-all duration-300 overflow-hidden sm:min-w-[192px] sm:text-base ${
						isDownloaded
							? 'bg-emerald-500 text-white border-2 border-emerald-500 shadow-emerald-500/30'
							: 'bg-transparent text-red-500 dark:text-white border-2 border-red-500 hover:bg-red-500 hover:text-white hover:-translate-y-1 hover:shadow-red-500/30'
					}`}
				>
					{isDownloaded ? (
						<>
							<CheckCircle2 className="h-5 w-5 shrink-0 animate-in zoom-in duration-300" />
							<span className="animate-in fade-in duration-300">Downloaded!</span>
						</>
					) : (
						<>
							<svg className="h-5 w-5 shrink-0 group-hover:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
							</svg>
							<span>Download CV</span>
						</>
					)}
				</a>
			</div>
		</>
	);
};

export default CvButton;
