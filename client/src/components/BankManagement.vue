<template>
  <div class="card">
    <div class="card-header">
      <h5>Bankverbindungen verwalten</h5>
    </div>
    <div class="card-body">
      <form @submit.prevent="save">
        <div class="row g-2">
          <div class="col-md-4">
            <input v-model="form.B_Standort" class="form-control" placeholder="Standort" />
          </div>
          <div class="col-md-4">
            <input v-model="form.B_Bezeichnung" class="form-control" placeholder="Bezeichnung" />
          </div>
          <div class="col-md-4">
            <input v-model="form.B_Kontonummer" class="form-control" placeholder="Kontonummer" />
          </div>
        </div>
        <div class="row g-2 mt-2">
          <div class="col-md-4">
            <input v-model="form.B_BLZ" class="form-control" placeholder="BLZ" />
          </div>
          <div class="col-md-4">
            <input v-model="form.B_SEPA" class="form-control" placeholder="SEPA" />
          </div>
          <div class="col-md-4">
            <input v-model="form.B_Institut" class="form-control" placeholder="Institut" />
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
            <th>Bezeichnung</th>
            <th>Kontonr.</th>
            <th>BLZ</th>
            <th>Institut</th>
            <th>Aktionen</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="b in list" :key="b.id">
            <td>{{ b.B_Standort }}</td>
            <td>{{ b.B_Bezeichnung }}</td>
            <td>{{ b.B_Kontonummer }}</td>
            <td>{{ b.B_BLZ }}</td>
            <td>{{ b.B_Institut }}</td>
            <td>
              <button class="btn btn-sm btn-outline-primary me-1" @click="edit(b)">Bearbeiten</button>
              <button class="btn btn-sm btn-danger" @click="remove(b.id)">Löschen</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import { ref, reactive, onMounted } from 'vue';
import { bankverbindungService } from '@/services/api.js';

export default {
  name: 'BankManagement',
  setup() {
    const list = ref([]);
    const form = reactive({
      id: null,
      B_Standort: '',
      B_Bezeichnung: '',
      B_Kontonummer: '',
      B_BLZ: '',
      B_SEPA: '',
      B_Institut: ''
    });

    const load = async () => {
      try {
        const res = await bankverbindungService.getAll();
        list.value = res.data;
      } catch (e) {
        console.error(e);
        alert('Fehler beim Laden');
      }
    };

    const save = async () => {
      try {
        if (form.id) {
          await bankverbindungService.update(form.id, form);
          alert('Bankverbindung aktualisiert');
        } else {
          await bankverbindungService.create(form);
          alert('Bankverbindung erstellt');
        }
        reset();
        await load();
      } catch (e) {
        console.error(e);
        alert('Fehler beim Speichern');
      }
    };

    const edit = (b) => {
      Object.assign(form, b);
    };

    const remove = async (id) => {
      if (!confirm('Löschen?')) return;
      try {
        await bankverbindungService.delete(id);
        await load();
      } catch (e) {
        console.error(e);
        alert('Fehler beim Löschen');
      }
    };

    const reset = () => {
      form.id = null;
      form.B_Standort = '';
      form.B_Bezeichnung = '';
      form.B_Kontonummer = '';
      form.B_BLZ = '';
      form.B_SEPA = '';
      form.B_Institut = '';
    };

    onMounted(load);

    return { list, form, save, edit, remove, reset };
  }
};
</script>
