<script> 
    import "../app.css";
    import Header from "../components/Header.svelte";
    import Footer from "../components/Footer.svelte";
    import { base } from '$app/paths';

    export const prerender = true;

    let y;
    let innerHeight = 0
    let innerWidth = 0

    function goTop()
    {
        document.body.scrollIntoView();
    }

</script>

<div class="relative flex flex-col max-w-[1400px] py-3 mx-auto w-full text-sm sm:text-base min-h-screen">
    <div class={"fixed bottom-0 w-full duration-200 flex p-10 z-[10] " + (y > 0 ? 'opacity-full pointer-events-auto' : 'opacity-0 pointer-events-none')}>
        <button aria-label="Go Top" on:click={goTop} class="lg:ml-[1400px]  md:ml-auto sm:ml-auto aspect-square rounded-full bg-[#07240a] border border-solid border-green-200 text-green-200 px-3 sm:px-4 hover:bg-green-800 cursor-pointer">
            <i class="fa-solid fa-arrow-up grid place-items-center aspect-square"></i>
        </button>
    </div>

    <Header {y}/>

    <slot />

    <Footer />
</div>

<svelte:window bind:scrollY={y} bind:innerHeight bind:innerWidth />