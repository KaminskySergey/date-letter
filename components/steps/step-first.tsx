"use client"
import { cn } from "@/lib/utills";
import { CardWrapper } from "../ui/CardWrapper";
import { gradients } from "@/const/gradients";
import { openings } from "@/const/openings";
import { invitations, INVITATION_MAX_LENGTH } from "@/const/invitations";
import { useLetterStore } from "@/store/letter-store";

   

export function StepFirst() {
    const gradient= useLetterStore((state) => state.gradient);
    const setGradient= useLetterStore((state) => state.setGradient);
    const opening = useLetterStore((state) => state.opening);
    const setOpening = useLetterStore((state) => state.setOpening);
    const invitationText = useLetterStore((state) => state.invitationText);
    const setInvitationText = useLetterStore((state) => state.setInvitationText);

    return (
        <>
        <CardWrapper title="Vibe (Live Background)" subtitle="Experience the magic of live backgrounds that bring your content to life.">
             <ul className="flex gap-3 flex-wrap">
                {
                    gradients.map((el) => (
                    <li key={el.id}>
                        <button type="button" style={{ background: el.value }} className={cn("w-25 cursor-pointer transition-all  h-16 rounded-md", {
                            "ring-2  ring-green": gradient === el.value,
                        })} onClick={() => setGradient(el.value)}>
                        </button>
                    </li>
                ))
                }
             </ul>

        </CardWrapper>
        <CardWrapper title="How will the letter open?" subtitle="Pick the little ritual that reveals your letter.">
             <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {
                    openings.map((el) => {
                        const Icon = el.icon;
                        const isActive = opening === el.id;
                        return (
                            <li key={el.id}>
                                <button
                                    type="button"
                                    aria-pressed={isActive}
                                    onClick={() => setOpening(el.id)}
                                    className="option flex h-full w-full cursor-pointer flex-col items-start gap-2 rounded-md p-3 text-left"
                                >
                                    <span
                                        className={cn("flex h-8 w-8 items-center justify-center rounded-full", {
                                            "sunset-gradient-bg text-white": isActive,
                                            "bg-surface-container text-primary": !isActive,
                                        })}
                                    >
                                        <Icon className="h-4 w-4" />
                                    </span>

                                    <span className="text-sm font-bold text-on-surface">{el.name}</span>

                                    <span className="text-xs leading-relaxed text-on-surface-variant">
                                        {el.description}
                                    </span>
                                </button>
                            </li>
                        );
                    })
                }
             </ul>
        </CardWrapper>
        <CardWrapper title="What will you ask?" subtitle="Pick a question or write your own words.">
             <ul className="flex flex-wrap gap-2 mb-4">
                {
                    invitations.map((el) => {
                        const isActive = invitationText === el.text;
                        return (
                            <li key={el.id}>
                                <button type="button" aria-pressed={isActive} className="option cursor-pointer rounded-full px-4 py-2 text-sm font-semibold text-on-surface aria-pressed:text-primary" onClick={() => setInvitationText(el.text)}>
                                    {el.text}
                                </button>
                            </li>
                        );
                    })
                }
             </ul>
             <label className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-on-surface">Your own text</span>
                <textarea
                    value={invitationText}
                    onChange={(e) => setInvitationText(e.target.value)}
                    maxLength={INVITATION_MAX_LENGTH}
                    rows={2}
                    placeholder="Write your question…"
                    className="field w-full resize-none rounded-2xl p-4 text-on-surface"
                />
                <span className="self-end text-xs text-on-surface-variant">{invitationText.length}/{INVITATION_MAX_LENGTH}</span>
             </label>
        </CardWrapper>
        </>
    )
}
