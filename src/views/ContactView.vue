<template>
  <div class="flex min-h-full flex-col">
    <!-- Main Content -->
    <main class="flex-col">

    <section class="flex items-center justify-center bg-surface dark:bg-bg-dark border-b border-border dark:border-border-dark transition-colors duration-300">
      <div class="max-w-6xl mx-auto px-6 py-20">
        <div class="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <!-- Text Content (Left) -->
          <div class="flex-1 text-left md:text-left">
            <h1 class="text-4xl md:text-5xl font-bold text-primary dark:text-primary-dark mb-6">Kontakt</h1>
            <p class="text-lg text-secondary dark:text-secondary-dark leading-relaxed">
              Sie stehen vor einer wichtigen Führungsentscheidung, möchten Veränderung aktiv gestalten oder Ihre Führungskompetenz weiterentwickeln?
              Ganz gleich, welches Anliegen Sie bewegt&nbsp;&ndash; ich nehme mir gerne Zeit für Ihr Thema und Ihre individuellen Herausforderungen.
            </p>
            <p class="pt-5 text-lg text-secondary dark:text-secondary-dark leading-relaxed">
              Ich freue mich darauf, Sie persönlich kennenzulernen und gemeinsam ins Gespräch zu kommen. <br>
            </p>
          </div>
          <!-- Image-->
          <div class="flex justify-center md:justify-end col-span-2">
            <div class=" w-80 h-96 bg-border dark:border-border-dark rounded-xl overflow-hidden">
              <img src="/images/Contact.jpg" alt="Hero portrait" class="w-full h-full scale-[1] object-cover [object-position:50%_75%]" />
            </div>
          </div>
        </div>
      </div>
    </section>

      <!-- 2. Contact Details Section -->
      <section class="flex items-start justify-center bg-surface dark:bg-bg-dark transition-colors duration-300">
      <div class="max-w-2xl mx-auto px-6 py-12 text-center">
        <h2 class="text-2xl font-bold text-primary dark:text-primary-dark mb-10">Kontakt Informationen:</h2>
        <div class="bg-white dark:bg-surface-dark p-5 rounded-xl shadow-card dark:shadow-card-dark transition-all duration-300 text-left">
          <h3 class="text-xl font-bold text-primary dark:text-primary-dark mb-4">Mag. Christian Peinbauer</h3>
          <div class="space-y-3 text-secondary dark:text-secondary-dark">
            <p>
              <span class="font-medium text-primary dark:text-primary-dark">Email:</span>
              <a href="mailto:christian.peinbauer@gmx.at" class="text-accent dark:text-accent-dark hover:text-accent-hover transition-colors duration-300 ml-2">
                christian.peinbauer@gmx.at
              </a>
            </p>
            <p>
              <span class="font-medium text-primary dark:text-primary-dark">Phone:</span>
              <a href="tel:+436643130835" class="text-accent dark:text-accent-dark hover:text-accent-hover transition-colors duration-300 ml-2">
                +43 664 3130835
              </a>
            </p>
          </div>
        </div>
      </div>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const currentYear = computed(() => new Date().getFullYear())
</script>
