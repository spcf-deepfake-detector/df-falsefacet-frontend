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
					
					<ShieldCheck size={25}/>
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
						

					</button>

				</div>

			</div>
			
		</section>
	)
}
