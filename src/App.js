import React from "react";
import Header from "./components/Header/Header";
import ArticlePage from "./components/Article/ArticlePage";
import "./index.css";

function App() {
  const sampleArticle = {
    title: " 'Kaithi 2' Confusion Clears: Lokesh Kanagaraj-Karthi Film Back on Track after Dispute Resolution",
    author: "Kavin Varsha",
    date: "2025-11-05",
    image: "/assets/kaithi.jpg",
    contentHtml: `<p>The Return of a Cult Classic 

CHENNAI, November 4, 2025: 

After months of silence and swirling speculation, clarity has finally emerged about one of Tamil cinema’s most anticipated projects — ‘Kaithi 2.’ The sequel to the 2019 blockbuster Kaithi is officially back in development, following the successful resolution of creative and financial disagreements between director Lokesh Kanagaraj, actor Karthi, and the production house. 

The confusion began earlier this year when reports surfaced suggesting that Kaithi 2 had been quietly shelved due to conflicts over salary adjustments, profit-sharing terms, and scheduling delays. However, reliable industry sources have now confirmed that all major issues have been settled and that the film is once again on solid ground. The revival of Kaithi 2 not only restores faith among fans but also re-energizes the growing Lokesh Cinematic Universe (LCU) — an interconnected series of films that has transformed the Tamil mainstream into something grander and more narratively ambitious. 

Revisiting the Legacy of Kaithi (2019) 

When Kaithi hit theatres in 2019, it was unlike any commercial film of its time. With no songs, no romantic subplot, and no conventional heroine, Lokesh Kanagaraj crafted a raw, relentless overnight thriller centered on an ex-convict named Dilli, portrayed masterfully by Karthi. The film followed Dilli’s journey to reunite with his young daughter while getting caught in a violent showdown between drug mafias and police officers. 

Audiences were gripped by the film’s emotional core — a father’s yearning set against a backdrop of bullets, blood, and redemption. Critics hailed it as a “new-age classic,” praising its taut screenplay, realistic action, and understated sentimentality. Kaithi went on to become both a critical darling and a box-office hit, collecting several awards and elevating Karthi’s reputation as one of South India’s most versatile performers. 

More importantly, the film planted the seed for what would eventually become the LCU, a shared cinematic universe linking characters and storylines across Lokesh’s subsequent hits, ‘Vikram’ (2022) starring Kamal Haasan and ‘Leo’ (2023) starring Vijay. Dilli’s name and the Kaithi events have been referenced repeatedly in these films, confirming that he is an essential thread in Lokesh’s grand design. 

What to Expect from Kaithi 2 

With the new agreement finalized, pre-production on Kaithi 2 is expected to commence soon. Industry talk suggests that Lokesh Kanagaraj has already completed the screenplay, which promises to delve deeper into Dilli’s past while exploring his transformation after the events of the first film. The sequel will reportedly expand the narrative’s scale — shifting from the single-night survival setup of Kaithi to a multi-layered story that connects to the broader criminal network teased in Vikram and Leo. 

Karthi, who delivered one of his career-best performances as Dilli, is said to be preparing for a physically demanding role. Sources close to the actor reveal that he will undergo a rigorous training and stunt program to match the elevated action sequences designed by Lokesh’s team. The makers are also eyeing an extensive international schedule, with some key portions rumored to be shot in Dubai and Eastern Europe to showcase the global scale of the smuggling syndicate hinted at in earlier LCU films. 

On the technical front, Anirudh Ravichander is almost confirmed to return as the music composer. His energetic score played a vital role in heightening the tension of Kaithi and later became a sonic identity for the entire LCU. Cinematography is likely to be handled by Sathyan Sooryan, whose gritty visual tone was integral to the first film’s success. The makers are also planning to collaborate with Hollywood stunt coordinators to deliver a heightened level of realism and intensity in the action scenes. 

While no official announcement has been made about the supporting cast, insiders hint that Arjun Das and Narain — whose characters are also part of the LCU — might reprise their roles to create narrative continuity. A few new characters are expected to be introduced, further expanding the criminal underworld and the moral conflicts that define Lokesh’s storytelling style. 

Industry Buzz, Fan Reaction, and the Road Ahead 

The reactivation of Kaithi 2 has triggered widespread excitement across social media. Within hours of the news breaking, hashtags like #Kaithi2, #DilliReturns, and #LokeshKanagaraj began trending on X (formerly Twitter). Fans celebrated the development with fan-made posters, speculative storyboards, and emotional tributes to Dilli’s character. Many are calling the sequel a “turning point” for the Tamil film industry, predicting that it could set new benchmarks for continuity and storytelling in Indian cinema. 

From an industry perspective, the project’s revival carries significant weight. The LCU has already grossed over ₹1,500 crore worldwide across its films, proving that the concept of a shared universe — once seen as a Hollywood novelty — can thrive in Indian storytelling when rooted in strong characters and cultural authenticity. Distributors and exhibitors are reportedly eager to collaborate, anticipating record-breaking business when the film releases. 

Meanwhile, Lokesh Kanagaraj remains tight-lipped about plot details but has hinted that Kaithi 2 will “explore the price of freedom and the burden of one’s past.” His ability to merge mass entertainment with human emotion has earned him a reputation as one of India’s most promising filmmakers. For Karthi, returning to Dilli offers both a creative challenge and a homecoming to a role that defined his career trajectory. 

Production is expected to roll out in early 2026, with a possible late-2026 or early-2027 theatrical release. Once completed, Kaithi 2 will stand as the next major pillar of the LCU, linking directly to future spin-offs and crossovers planned by Lokesh and his team. 

As all eyes turn toward this long-awaited sequel, one thing is certain — the confusion is over, and Dilli is back. The stage is set for another gritty, emotional, and explosive chapter in Tamil cinema’s most ambitious cinematic saga. </p>`,
    tags: ["Cinema", "Interview"],
  related: [
    { id: 1, title: "Trailer out: Superstar's next", time: "2h ago" },
    { id: 2, title: "Box office buzz", time: "1d ago" }
  ]
  };

  return (
    <div>
      <Header />
      <ArticlePage article={sampleArticle} />
      <footer style={{borderTop:"1px solid #eee", padding:"20px 0", textAlign:"center", color:"var(--muted)"}}>
        <div className="container">© 2025 NewsSite — All rights reserved</div>
      </footer>
    </div>
  );
}

export default App;
