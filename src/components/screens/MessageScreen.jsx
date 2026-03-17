"use client"

import { useState } from "react"

export default function MessageScreen() {
    const [opened, setOpened] = useState(false)

    return (
        <div className="bg-[#fff8fc] p-7 rounded-[60px] drop-shadow-2xl min-w-48 w-full max-w-110 relative flex flex-col items-center gap-4 my-10">
            <div
                className="text-center">
                <h2
                    className="text-2xl md:text-3xl font-semibold text-primary text-center"
                >
                    A Special Message
                </h2>

                <p className="text-primary/70 text-sm">
                    open chey iga
                </p>
            </div>

            <div
                onClick={() => setOpened(!opened)}
                className={`card  relative h-71.25 w-full rounded-[40px] overflow-hidden shadow-inner cursor-pointer transition-all bg-linear-to-b from-white/80 to-pink-200 flex items-center justify-center max-w-71.25`}
            >
                <div className={`cover ${opened ? "opacity-0" : "opacity-100"} pointer-events-none z-10 bg-[#ffedea]!`} />

                <div className="relative px-6 h-56 overflow-y-auto text-foreground">
                    Happy Birthday, bujji sorry bujji neku chala kopam teppicha ippatidhaka inka repeat cheyya i will change for uu,love uu so much bujji nuvuu vachaka eyy na life lo malli happiness vachindhi inka oka ardham vachindi, idont want to miss uu again in my life telusu ga bujji neku naa gurinchi nuvuu lekapthey etla unta cheppu nuvee cheppali ga koncham kopam taggichuko bujji telusu neney alvatu chesa ani naa kosam tagichuko bujji please telusu nenu niku priority time ivvatley ani kani aa gap ni fill cheyyaniki eyy try chestunna bujji nenub kuda please ardham cheskoo ippati varaku nenu ninnu entha edpinchanoo naku telusu bujji vatiki annitiki sorry very sorry bujji chalu inka msg peddadi ayindhi migithadhi phone lo cheptha HAPPY BIRTHDAY BUJJI i love uuu so muchhhh💗
                </div>
            </div>
        </div>
    )
}
