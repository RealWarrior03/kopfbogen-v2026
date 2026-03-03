<template>
  <div class="card">
    <div class="card-header">
      <h5>Standorte verwalten</h5>
    </div>
    <div class="card-body">
      <form @submit.prevent="save">
        <div class="row g-2">
          <div class="col-md-4">
            <input v-model="form.S_standort" class="form-control" placeholder="Standort" />
          </div>
          <div class="col-md-4">
            <input v-model="form.S_name" class="form-control" placeholder="Name" />
          </div>
          <div class="col-md-4">
            <input v-model="form.S_strasse" class="form-control" placeholder="Strasse" />
          </div>
        </div>
        <div class="row g-2 mt-2">
          <div class="col-md-4">
            <input v-model="form.S_PLZ" class="form-control" placeholder="PLZ" />
          </div>
          <div class="col-md-4">
            <input v-model="form.S_ort" class="form-control" placeholder="Ort" />
          </div>
        </div>
        <div class="mt-2 d-flex gap-2">
          <button class="btn btn-primary" type="submit">Speichern</button>
          <button class="btn btn-secondary" type="button" @click="reset">Neu</button>
        </div>
      </form>

      <hr />

      <table class="table table-striped mt-3">
        <thead>
          <tr>
            <th>Standort</th>
            <th>Name</th>
            <th>Strasse</th>
            <th>PLZ</th>
            <th>Ort</th>
            <th>Aktionen</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="s in list" :key="s.id">
            <td>{{ s.S_standort }}</td>
            <td>{{ s.S_name }}</td>
            <td>{{ s.S_strasse }}</td>
            <td>{{ s.S_PLZ }}</td>
            <td>{{ s.S_ort }}</td>
            <td>
              <button class="btn btn-sm btn-outline-primary me-1" @click="edit(s)">Bearbeiten</button>
              <button class="btn btn-sm btn-danger" @click="remove(s.id)">Löschen</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import { ref, reactive, onMounted } from 'vue';
import { standortService } from '@/services/api.js';

export default {
  name: 'StandortManagement',
  setup() {
    const list = ref([]);
    const form = reactive({
      id: null,
      S_standort: '',
      S_name: '',
      S_strasse: '',
      S_PLZ: null,
      S_ort: ''
    });

    const load = async () => {
      try {
        const res = await standortService.getAll();
        list.value = res.data;
      } catch (e) {
        console.error(e);
        alert('Fehler beim Laden');
      }
    };

    const save = async () => {
      try {
        if (form.id) {
          await standortService.update(form.id, form);
          alert('Standort aktualisiert');
        } else {
          await standortService.create(form);
          alert('Standort erstellt');
        }
        reset();
        await load();
      } catch (e) {
        console.error(e);
        alert('Fehler beim Speichern');
      }
    };

    const edit = (s) => {
      Object.assign(form, s);
    };

    const remove = async (id) => {
      if (!confirm('Löschen?')) return;
      try {
        await standortService.delete(id);
        await load();
      } catch (e) {
        console.error(e);
        alert('Fehler beim Löschen');
      }
    };

    const reset = () => {
      form.id = null;
      form.S_standort = '';
      form.S_name = '';
      form.S_strasse = '';
      form.S_PLZ = null;
      form.S_ort = '';
    };

    onMounted(load);

    return { list, form, save, edit, remove, reset };
  }
};
</script>
