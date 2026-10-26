import { Container } from "./Container";
import { Logo } from "./Logo";

export function Header() {
	return (
		<header className='sticky inset-0 z-50 py-2 border-b border-border w-full'>
            <Container className="flex items-center justify-between">
                <Logo />
            </Container>
        </header>
	);
}
