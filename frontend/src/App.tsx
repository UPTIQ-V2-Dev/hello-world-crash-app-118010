import { Button } from './components/ui/button';

export const App = () => {
    const handleHazardClick = () => {
        throw new Error('Hello World');
    };

    return (
        <div className='h-screen w-screen flex flex-col items-center justify-center gap-8 bg-background'>
            <h1 className='text-4xl font-bold text-foreground'>Hello World</h1>
            <Button
                onClick={handleHazardClick}
                variant='destructive'
                size='lg'
            >
                Hazard Button ⚠️
            </Button>
        </div>
    );
};
