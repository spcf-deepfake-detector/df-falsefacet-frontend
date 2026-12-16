import{
	UploadCloud,
	ShieldCheck,
	FileImage,
	Video
}from "lucide-react";

import"../styles/hero.css";

function hero() {

	return(

		<section className="hero" id="home">
			
			<div className="hero-content"> 
				
				<div className="hero-badge">
					
					<ShieldCheck size={15}/>
					AI POWERED DEEPFAKE DETECTION				
					</div>
				<h1>
					SEE BEYOND
					<br/>
					THE <span>FAKE.</span>
					
				</h1>

				<p className="Hero-description">
					Protect yourself from digital deception.
					FALSEFACET uses advanced atificial intelligence
					to detect manipulate images and videos with 
					powerful deepfake detection technology.

				</p>

				<div className="hero-buttons">

					<button className="hero-primary-btn">
						<UploadCloud size={18}/>
						Start Detection
					</button>
					<button className="hero-secondary-btn">
						Learn More
					</button>

				</div>

				<div className="hero-supported">
					<span>
						<FileImage size={16}/>
							Image Detection
					</span>
					<span>
						<Video size={16}/>
							Video Detection
					</span>


				</div>

			</div>

			<div className="hero-visual">

				<div className="hero-glow">
					
					</div>

					<div className="detection-card">

						<div className="detection-header">
							<ShieldCheck size={20}/>
							<span>
								FALSEFACET ANALYSIS
							</span>

							</div>

							<div className="upload-area">

								<div className="upload-icon">
									<UploadCloud size={35}/>
								</div>

								<h3>
									Upload Media
								</h3>


								<p>
									Drag and Drop image or video here
								</p>

								<button className="upload-btn">
									Choose File
								</button>

								<small>
									Support JPG, PNG, MP4 and MOV
								</small>

							</div>

							<div className="detection-footer">

								<span>
									AI DETECTION ENGINE
								</span>
								
								<span className="engine-status">
									<span></span>
									Ready
								</span>

							</div>

						</div>


					</div>
				
			</section>
	)
}
export default Hero;
