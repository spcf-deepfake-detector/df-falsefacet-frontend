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
			</div>
			
		</section>
	)
}
