<script setup lang="ts">
import { ref, onMounted } from "vue";
import { http } from "./lib/http";
import { useUser } from "./stores/user";

type Book = { id: string; title: string; author: string; coverUrl?: string; avgRating?: number|null };

const user = useUser();
const books = ref<Book[]>([]);
const signName = ref("");
const form = ref({ title: "", author: "", coverUrl: "" });

async function loadBooks() { books.value = (await http.get("/books")).data; }
async function addBook() {
  await http.post("/books", { title: form.value.title, author: form.value.author, coverUrl: form.value.coverUrl || undefined });
  form.value = { title: "", author: "", coverUrl: "" };
  await loadBooks();
}
async function signIn() { await user.signIn(signName.value); }

onMounted(async () => { await user.fetchMe().catch(()=>{}); await loadBooks(); });
</script>

<template>
  <v-app>
    <v-main>
      <div class="pa-6" style="max-width:900px;margin:0 auto;">
        <h2 class="mb-4">Bookbox</h2>

        <div class="mb-6">
          <div v-if="user.me">Signed in as <b>{{ user.me.displayName }}</b></div>
          <div v-else class="d-flex ga-3">
            <input v-model="signName" placeholder="Display name" />
            <button @click="signIn">Sign In</button>
          </div>
        </div>

        <div class="mb-6">
          <h3>Add a book</h3>
          <input v-model="form.title" placeholder="Title" />
          <input v-model="form.author" placeholder="Author" />
          <input v-model="form.coverUrl" placeholder="Cover URL (optional)" />
          <button @click="addBook" :disabled="!form.title || !form.author">Add</button>
        </div>

        <h3>Books</h3>
        <ul>
          <li v-for="b in books" :key="b.id"><b>{{ b.title }}</b> — {{ b.author }} (avg: {{ b.avgRating ?? "—" }})</li>
        </ul>
      </div>
    </v-main>
  </v-app>
</template>
