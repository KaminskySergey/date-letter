import { RunawayButton } from './RunawayButton';
import { Button } from './Button';
import { useOpenScreen } from '@/hooks/useOpenScreen';
import Sticker from './Sticker';
import { useLetterStore } from '@/store/letter-store';
import { stickers } from '@/const/stickers';





interface IPhoneFrameContent {
    round: number
}

export default function PhoneFrameContent({ round }: IPhoneFrameContent) {
    const { Cover, handleOpen, isOpened, coverKey } = useOpenScreen(round);
    const icon = useLetterStore((state) => state.icon);
    const stickerSrc = (stickers.find((el) => el.id === icon) ?? stickers[0]).src;
    const invitationText = useLetterStore((state) => state.invitationText);
    const changeIcon = useLetterStore((state) => state.setIcon);
    return (
        <>
            {Cover && !isOpened && (
                <div className="absolute inset-0 overflow-hidden rounded-[37px]">
                    <Cover key={coverKey} onOpen={handleOpen} />
                </div>
            )}

            {isOpened && (
                <div className="relative z-10 flex flex-col items-center gap-4">
                    <Sticker src={stickerSrc} />
                    <p className="text-white wrap-break-words whitespace-normal font-bold text-center text-[24px]">
                        {invitationText}
                    </p>
                    <div className="flex gap-3 w-[80%]">
                        <Button variant="secondary" className="bg-white min-w-20 shrink-0 border-none">
                            Ja
                        </Button>
                        <RunawayButton>Nein</RunawayButton>
                    </div>
                </div>
            )}
        </>
    );
}
