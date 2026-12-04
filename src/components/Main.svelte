<script>
    import Step from "./Step.svelte";
    import { base } from '$app/paths';

    let steps = [ {name: 'Lossless Image Compression Codec', icon: 'fa-solid fa-image', href: 'https://github.com/Link-builds/Image_compression'}, {name: 'Autonomous Mobile Robot', icon: 'fa-solid fa-truck-monster'}, {name: 'OpenGL 3D Renderer', icon: 'devicon-opengl-plain inline-block scale-[1.35]', href: 'https://github.com/Link-builds/OpenGL-renderer'} ]

    let benefits = [ {name: 'Benefit1', desc: 'Describe benefit1'}, {name: 'Benefit1', desc: 'Describe benefit2'}, {name: 'Benefit3', desc: 'Describe benefit3'}]
</script>

<main class="flex flex-col flex-1 p-4">
    <section id="intro" class="grid grid-cols-1 lg:grid-cols-2 gap-10 py-8 sm:py-14">
        <div class="flex flex-col lg:justify-center text-center lg:text-left gap-6 md:gap-8 lg:gap-10">
            <h2 class="font-semibold text-4xl sm:text-5xl md:text-6xl">
                Hello! My name is <span class="mono text-green-400">Pavle Obradović</span><br/>
            </h2>
            <p class="text-base sm:text-lg md:text-xl">
                M.Sc. Mechanical Engineer - <span class="mono text-green-400">Information Scientist</span>
            </p>

            <p style="text-align:justify">
                I am a developer with knowledge spanning both computer science and mechanical engineering. Throughout my studies I have gained programming experience ranging from embedded systems programming to working with various machine learning and optimization algorithms. I am a collaborative team member with strong communication and planning skills, and a genuine curiosity for all things computing.
            </p>

            <a href="https://www.linkedin.com/in/pavleo404/" target="_blank" class="blueShadow mx-auto lg:mr-auto lg:ml-0 md:text-lg sm:text-xl mono relative overflow-hidden px-6 py-3 group rounded-full bg-white text-slate-950">
                <div class="absolute rounded-full top-0 right-full w-full h-full bg-green-400 opacity-20 group-hover:translate-x-full z-0 duration-500">
                </div>

                <h4 class="relative z-9">Get In Touch &rarr;
                </h4>
            </a>
        </div>

        <div class="relative grid place-items-center">
            <img src="{base}/images/Me.png" alt="Profile" class="object-cover z-[2] max-h-[62vh] [filter:drop-shadow(2px_0_0_#ffffff)_drop-shadow(-2px_0_0_#ffffff)_drop-shadow(0_2px_0_#ffffff)_drop-shadow(0_-2px_0_#ffffff)_drop-shadow(1.5px_1.5px_0_#ffffff)_drop-shadow(-1.5px_-1.5px_0_#ffffff)_drop-shadow(1.5px_-1.5px_0_#ffffff)_drop-shadow(-1.5px_1.5px_0_#ffffff)]"/>
        </div>

    </section>

    <section id="projects" class="py-20 lg:py-32 flex flex-col gap-24">
        <div class="flex flex-col gap-2 text-center">
            <h6 class="text-lg sm:text-xl md:text-2xl">
                Relevant projects I am most proud of
            </h6>

            <h3 class="font-semibold text-3xl sm:text-4xl md:5xl">
                Check out some of my <span class="mono text-green-400">work</span>:
            </h3>
        </div>

        <a href="https://github.com/Link-builds" target="_blank" class="mx-auto px-4 py-2 rounded-md border border-solid border-white flex items-center gap-2 -mb-4 sm:-mb-0 -mt-10 hover:border-green-700 duration-200">
            <i class="fa-brands fa-github"></i>
            <p>Personal Github page</p>
        </a>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-10">
            <Step step={steps[0]}>
                <p style="text-align:center">Designed, implemented and benchmarked a lossless image compression codec from scratch, using canonical
Huffman coding and variable block-size filtering. <br><strong class="text-green-400">C++, CMake, Python, stb_image, Huffman coding</strong></p>
            </Step>

            <Step step={steps[1]}>
                <p style="text-align:center">Co-developed a mobile robot for autonomous navigation in a simulated factory setting. Responsible for state estimation and training data collection. Academic project, not on Github.
                <br><strong class="text-green-400">Machine Learning, A* algorithm, Kalman filter, MATLAB</strong></p>
            </Step>
            
            <Step step={steps[2]}>
                <p style="text-align:center ">Building a 3D rendering sandbox in OpenGL/C++ as a base for an eventual physics engine, with an editor-style camera and an ImGui-based UI overlay. Work in progress.<br> <strong class="text-green-400">C++, OpenGL, GLFW, GLM, ImGui, CMake</strong></p>
            </Step>
        </div>
    </section>

    <section id="about", class="py-20 pt-10 lg:pt-16 lg:py-32 flex flex-col gap-16 sm:gap-20 md:gap-24 relative">
        <div class="flex flex-col gap-2 text-center relative before:absolute before:top-0 before:left-0 before:w-2/3 before:h-1.5 before:bg-green-700 after:absolute after:bottom-0 after:right-0 after:w-2/3 after:h-1.5 after:bg-green-700 py-4">
            <h6 class="text-lg sm:text-xl md:text-2xl"> Want to know more?</h6>
            <h3 class="font-semibold text-3xl sm:text-4xl md:text-5xl">Check out my <span class="mono text-green-400 hover:text-green-200 duration-200 transition-colors animate-pulse"><a href="{base}/assets/PavleObradovicCV_private.pdf">resume</a></span></h3>
        </div>

    </section>
</main>