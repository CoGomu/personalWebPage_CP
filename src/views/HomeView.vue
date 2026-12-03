<template>
  <div class="flex min-h-full flex-col">
    <!-- 1. Hero Section -->
    <section class="flex items-center justify-center bg-surface dark:bg-bg-dark transition-colors duration-300">
      <div class="max-w-6xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-8">
        <div class="flex-1">
          <div class="text-4xl md:text-5xl font-bold text-primary dark:text-primary-dark mb-6">
            <h1 class="">Führungskräfte-Coaching</h1>
          </div>
          <p class="text-lg text-secondary dark:text-secondary-dark mb-4">
            Führungskräfte stehen täglich vor anspruchsvollen Entscheidungen, komplexen Situationen und
            herausfordernden Gesprächen. Erfolg entsteht nicht auf perfekten Wegen, sondern im bewussten
            Umgang mit Steigungen, Kurven und Gegenwind.
            Wir können den Weg nicht immer verändern. Aber wir können entscheiden, wie wir ihn
            fahren.
            Ich begleite Führungskräfte dabei, Klarheit zu gewinnen, wirksam zu handeln und ihren eigenen
            Führungsstil weiterzuentwickeln.
          </p>
          <h1 class="text-2xl text-center md:text-2xl font-bold text-primary dark:text-primary-dark mb-4">
            "Führung bedeutet nicht, den Weg zu ebnen, <br>
            sondern vorausschauend zu handeln, auch bei Gegenwind den eigenen Kurs zu halten und das Tempo bewusst zu wählen."
          </h1>
        </div>
        <div class="flex justify-center">
          <div class="w-80 h-96 bg-border dark:border-border-dark rounded-xl overflow-hidden">
            <img src="/images/hero-portrait.jpg" alt="Hero portrait" class="w-full h-full scale-[1.3] object-cover [object-position:50%_75%]" />
          </div>
        </div>
      </div>
    </section>
    <div class="flex-grow"></div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const currentYear = computed(() => new Date().getFullYear())
</script>
