<script>
    export let y;

    let tabs = [ {name: 'Projects', link: '#projects'}, {name: 'About Me', link: '#about'} ];
</script>

<header class={"sticky z-[10] top-0 duration-200 px-6 flex items-center justify-between border border-solid " + (y > 0 ? 'py-4 bg-green-950 border-green-200 rounded-full' : 'py-6 bg-transparent border-transparent')}>
    <h1 class="font-medium">
        <b class="font-bold mono">Pavle Obradović</b> 
    </h1>

    <div class="sm:flex ml-auto pr-4 gap-4 items-center hidden">
        {#each tabs as tab, index}
            <a href={tab.link} class="duration-200 hover:text-green-400">
                <p>{tab.name}</p>
            </a>      
        {/each}
    </div>

    <a href="https://www.linkedin.com/in/pavleo404/" target="_blank" class="blueShadow relative overflow-hidden px-5 py-2 group rounded-full bg-white text-slate-950">
        <div class="absolute rounded-full top-0 right-full w-full h-full bg-green-400 opacity-20 group-hover:translate-x-full z-0 duration-500">
        </div>

        <h4 class="relative z-9">Contact me</h4>
    </a>
</header>