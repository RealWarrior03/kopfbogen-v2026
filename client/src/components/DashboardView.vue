<template>
  <div class="row h-100">
    <!-- Sidebar -->
    <div class="col-md-3 bg-light border-end p-3 d-flex flex-column" style="max-height: 100vh; overflow-y: auto;">
      <!-- Neuer Eintrag -->
      <div class="mb-4">
        <h5 class="mb-3">IT Tools: Kopfbögen</h5>
        <div class="input-group">
          <input 
            v-model="newKopfbogenName"
            type="text" 
            class="form-control" 
            placeholder="Name"
            @keyup.enter="createNewKopfbogen"
          />
          <button 
            class="btn btn-primary" 
            @click="createNewKopfbogen"
            :disabled="!newKopfbogenName.trim()"
          >
            Erstellen
          </button>
        </div>
      </div>

      <!-- Kopfbogen-Zuordnung + Management Views -->
      <div class="mb-4">
        <button 
          class="btn btn-outline-secondary w-100 mb-2"
          @click="toggleZuordnung"
        >
          Kopfbogen-Zuordnung bearbeiten
        </button>
        <button
          class="btn btn-outline-secondary w-100 mb-2"
          @click="toggleBankManagement"
        >
          Bankverbindungen verwalten
        </button>
        <button
          class="btn btn-outline-secondary w-100"
          @click="toggleStandortManagement"
        >
          Standorte verwalten
        </button>
      </div>

      <!-- Kopfbogen-Liste -->
      <div class="flex-grow-1">
        <h5 class="mb-3">Kopfbögen ({{ kopfboegen.length }})</h5>
        <div class="list-group">
          <button 
            v-for="kopfbogen in kopfboegen"
            :key="kopfbogen.id"
            @click="selectKopfbogen(kopfbogen)"
            :class="['list-group-item', 'list-group-item-action', {
              active: selectedKopfbogen?.id === kopfbogen.id
            }]"
          >
            <div class="d-flex justify-content-between align-items-center">
              <span>{{ kopfbogen.nachname }}, {{ kopfbogen.vorname }}</span>
              <span 
                :class="['badge', 'rounded-pill', kopfbogen.aktiv ? 'bg-success' : 'bg-secondary']"
              >
                {{ kopfbogen.aktiv ? 'aktiv' : 'inaktiv' }}
              </span>
            </div>
          </button>
        </div>
      </div>
    </div>

    <!-- Hauptansicht -->
    <div class="col-md-9 p-4 overflow-y-auto" style="max-height: 100vh;">
      <template v-if="showZuordnung">
        <div class="card">
          <div class="card-header">
            <h5>Kopfbogen-Zuordnung</h5>
          </div>
          <div class="card-body">
            <div class="mb-3">
              <div class="row">
                <div class="col-md-6">
                  <label class="form-label">User ID</label>
                  <input 
                    v-model="newZuordnung.userid"
                    type="text" 
                    class="form-control"
                  />
                </div>
                <div class="col-md-6">
                  <label class="form-label">Kopfbogen</label>
                  <input 
                    v-model="newZuordnung.kopfbogen"
                    type="text" 
                    class="form-control"
                  />
                </div>
              </div>
              <button 
                class="btn btn-success mt-2"
                @click="createZuordnung"
                :disabled="!newZuordnung.userid.trim() || !newZuordnung.kopfbogen.trim()"
              >
                Neue Zuordnung
              </button>
            </div>

            <table class="table table-striped">
              <thead>
                <tr>
                  <th>User ID</th>
                  <th>Kopfbogen</th>
                  <th>Aktion</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="zuordnung in zuordnungen" :key="zuordnung.id">
                  <td>{{ zuordnung.userid }}</td>
                  <td>{{ zuordnung.kopfbogen }}</td>
                  <td>
                    <button 
                      class="btn btn-sm btn-danger"
                      @click="deleteZuordnung(zuordnung.id)"
                    >
                      Löschen
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </template>

      <template v-else-if="showBankManagement">
        <BankManagement />
      </template>

      <template v-else-if="showStandortManagement">
        <StandortManagement />
      </template>

      <template v-else-if="selectedKopfbogen">
        <div class="card">
          <div class="card-header">
            <h5>Kopfbogen bearbeiten</h5>
          </div>
          <div class="card-body">
            <form @submit.prevent="saveKopfbogen">
              <!-- Validierungsfehler -->
              <div v-if="validationErrors.length > 0" class="alert alert-danger">
                <ul class="mb-0">
                  <li v-for="(error, index) in validationErrors" :key="index">
                    {{ error }}
                  </li>
                </ul>
              </div>

              <!-- Formularfelder -->
              <div class="row">
                <div class="col-md-6 mb-3">
                  <label class="form-label">User ID</label>
                  <input 
                    v-model="formData.userid"
                    type="text" 
                    class="form-control"
                  />
                </div>
                <div class="col-md-6 mb-3">
                  <label class="form-label">Vorname</label>
                  <input 
                    v-model="formData.vorname"
                    type="text" 
                    class="form-control"
                  />
                </div>
              </div>

              <div class="row">
                <div class="col-md-6 mb-3">
                  <label class="form-label">Nachname *</label>
                  <input 
                    v-model="formData.nachname"
                    type="text" 
                    class="form-control"
                    required
                  />
                </div>
                <div class="col-md-6 mb-3">
                  <label class="form-label">Titel</label>
                  <input 
                    v-model="formData.titel"
                    type="text" 
                    class="form-control"
                  />
                </div>
              </div>

              <div class="row">
                <div class="col-md-6 mb-3">
                  <label class="form-label">Telefon</label>
                  <input 
                    v-model="formData.telefon"
                    type="text" 
                    class="form-control"
                  />
                </div>
                <div class="col-md-6 mb-3">
                  <label class="form-label">Fax</label>
                  <input 
                    v-model="formData.fax"
                    type="text" 
                    class="form-control"
                  />
                </div>
              </div>

              <div class="mb-3">
                <label class="form-label">E-Mail</label>
                <input 
                  v-model="formData.email"
                  type="email" 
                  class="form-control"
                />
              </div>

              <div class="row">
                <div class="col-md-6 mb-3">
                  <label class="form-label">Kurzzeichen</label>
                  <input 
                    v-model="formData.kurzzeichen"
                    type="text" 
                    class="form-control"
                  />
                </div>
                <div class="col-md-6 mb-3">
                  <label class="form-label">Bankverbindung</label>
                  <select v-model="formData.bankverbindung" class="form-select">
                    <option value="">-- bitte wählen --</option>
                    <option v-for="b in bankverbindungen" :key="b.id" :value="b.id">
                      {{ b.B_Bezeichnung }}{{ b.B_Standort ? ` (${b.B_Standort})` : '' }}
                    </option>
                  </select>
                </div>
              </div>

              <div class="row">
                <div class="col-md-6 mb-3">
                  <label class="form-label">Standort</label>
                  <select v-model="formData.standort" class="form-select">
                    <option value="">-- bitte wählen --</option>
                    <option v-for="s in standorte" :key="s.id" :value="s.id">
                      {{ s.S_standort }}{{ s.S_name ? ` - ${s.S_name}` : '' }}
                    </option>
                  </select>
                </div>
                <div class="col-md-6 mb-3">
                  <label class="form-label">Sprechzeiten</label>
                  <input 
                    v-model="formData.sprechzeiten"
                    type="text" 
                    class="form-control"
                  />
                </div>
              </div>

              <div class="row">
                <div class="col-md-6 mb-3">
                  <label class="form-label">PLZ *</label>
                  <input
                    v-model="formData.PLZ"
                    type="text"
                    class="form-control"
                    required
                  />
                </div>
                <div class="col-md-6 mb-3">
                  <label class="form-label">Dokument *</label>
                  <input
                    v-model="formData.dokument"
                    type="text"
                    class="form-control"
                    required
                  />
                </div>
              </div>

              <div class="row">
                <div class="col-md-6 mb-3">
                  <label class="form-label">Funktion</label>
                  <input 
                    v-model="formData.funktion"
                    type="text" 
                    class="form-control"
                  />
                </div>
                <div class="col-md-6 mb-3">
                  <label class="form-label">Funktion 2</label>
                  <input 
                    v-model="formData.funktion2"
                    type="text" 
                    class="form-control"
                  />
                </div>
              </div>

              <div class="mb-3">
                <label class="form-label">Abteilung</label>
                <input 
                  v-model="formData.abteilung"
                  type="text" 
                  class="form-control"
                />
              </div>

              <div class="mb-3">
                <div class="form-check form-switch">
                  <input 
                    v-model="formData.aktiv"
                    type="checkbox" 
                    class="form-check-input"
                    id="aktivSwitch"
                  />
                  <label class="form-check-label" for="aktivSwitch">
                    Aktiv
                  </label>
                </div>
              </div>

              <div class="d-flex gap-2">
                <button type="submit" class="btn btn-primary">
                  Änderungen speichern
                </button>
                <button 
                  type="button"
                  class="btn btn-danger"
                  @click="deleteCurrentKopfbogen"
                >
                  Löschen
                </button>
              </div>
            </form>
          </div>
        </div>
      </template>

      <template v-else>
        <div class="alert alert-info">
          Bitte wählen Sie einen Kopfbogen aus der Liste aus.
        </div>
      </template>
    </div>
  </div>
</template>
<script>
import { ref, reactive, onMounted } from 'vue';
import { kopfbogenService, zuordnungService, bankverbindungService, standortService } from '@/services/api.js';
import BankManagement from './BankManagement.vue';
import StandortManagement from './StandortManagement.vue';

export default {
  name: 'DashboardView',
  components: { BankManagement, StandortManagement },
  setup() {
    const kopfboegen = ref([]);
    const selectedKopfbogen = ref(null);
    const showZuordnung = ref(false);
    const showBankManagement = ref(false);
    const showStandortManagement = ref(false);
    const newKopfbogenName = ref('');
    const validationErrors = ref([]);
    const zuordnungen = ref([]);

    const formData = reactive({
      userid: '',
      vorname: '',
      nachname: '',
      titel: '',
      telefon: '',
      fax: '',
      email: '',
      kurzzeichen: '',
      bankverbindung: '',
      standort: '',
      sprechzeiten: '',
      funktion: '',
      funktion2: '',
      abteilung: '',
      PLZ: '',
      dokument: '',
      aktiv: false
    });

    const newZuordnung = reactive({
      userid: '',
      kopfbogen: ''
    });

    const bankverbindungen = ref([]);
    const standorte = ref([]);

    const loadKopfboegen = async () => {
      try {
        const response = await kopfbogenService.getAll();
        kopfboegen.value = response.data;
      } catch (error) {
        console.error('Fehler beim Laden der Kopfbögen:', error);
        alert('Fehler beim Laden der Kopfbögen');
      }
    };

    const loadZuordnungen = async () => {
      try {
        const response = await zuordnungService.getAll();
        zuordnungen.value = response.data;
      } catch (error) {
        console.error('Fehler beim Laden der Zuordnungen:', error);
      }
    };

    const loadBankverbindungen = async () => {
      try {
        const response = await bankverbindungService.getAll();
        bankverbindungen.value = response.data;
      } catch (error) {
        console.error('Fehler beim Laden der Bankverbindungen:', error);
      }
    };

    const loadStandorte = async () => {
      try {
        const response = await standortService.getAll();
        standorte.value = response.data;
      } catch (error) {
        console.error('Fehler beim Laden der Standorte:', error);
      }
    };

    const toggleZuordnung = () => {
      // toggle the view; if opening, clear selection
      const opening = !showZuordnung.value;
      showZuordnung.value = opening;
      showBankManagement.value = false;
      showStandortManagement.value = false;
      if (opening) selectedKopfbogen.value = null;
    };

    const toggleBankManagement = () => {
      const opening = !showBankManagement.value;
      showBankManagement.value = opening;
      showZuordnung.value = false;
      showStandortManagement.value = false;
      if (opening) selectedKopfbogen.value = null;
    };

    const toggleStandortManagement = () => {
      const opening = !showStandortManagement.value;
      showStandortManagement.value = opening;
      showZuordnung.value = false;
      showBankManagement.value = false;
      if (opening) selectedKopfbogen.value = null;
    };

    const selectKopfbogen = async (kopfbogen) => {
      selectedKopfbogen.value = kopfbogen;
      showZuordnung.value = false;
      showBankManagement.value = false;
      showStandortManagement.value = false;
      validationErrors.value = [];

      // Formular mit Kopfbogendaten füllen
      Object.assign(formData, {
        userid: kopfbogen.userid || '',
        vorname: kopfbogen.vorname || '',
        nachname: kopfbogen.nachname || '',
        titel: kopfbogen.titel || '',
        telefon: kopfbogen.telefon || '',
        fax: kopfbogen.fax || '',
        email: kopfbogen.email || '',
        kurzzeichen: kopfbogen.kurzzeichen || '',
        bankverbindung: kopfbogen.bankverbindung || '',
        standort: kopfbogen.standort || '',
        sprechzeiten: kopfbogen.sprechzeiten || '',
        funktion: kopfbogen.funktion || '',
        funktion2: kopfbogen.funktion2 || '',
        abteilung: kopfbogen.abteilung || ''
        , aktiv: kopfbogen.aktiv === true
        , PLZ: kopfbogen.plz || ''
        , dokument: kopfbogen.dokument || ''
      });
    };

    const saveKopfbogen = async () => {
      validationErrors.value = [];

      if (!formData.nachname || formData.nachname.trim() === '') {
        validationErrors.value.push('Nachname ist erforderlich');
        return;
      }

      if (formData.email && formData.email.trim() !== '') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
          validationErrors.value.push('Ungültige E-Mail-Adresse');
          return;
        }
      }

      try {
        await kopfbogenService.update(selectedKopfbogen.value.id, formData);
        alert('Kopfbogen erfolgreich gespeichert');
        await loadKopfboegen();
      } catch (error) {
        console.error('Fehler beim Speichern:', error);
        if (error.response?.data?.errors) {
          validationErrors.value = error.response.data.errors;
        } else {
          alert('Fehler beim Speichern des Kopfbogens');
        }
      }
    };

    const createNewKopfbogen = async () => {
      if (!newKopfbogenName.value.trim()) {
        alert('Bitte geben Sie einen Namen ein');
        return;
      }

      const [nachname, vorname] = newKopfbogenName.value.split(' ');

      try {
        await kopfbogenService.create({
          nachname: nachname || '',
          vorname: vorname || '',
          userid: '',
          titel: '',
          telefon: '',
          fax: '',
          email: '',
          kurzzeichen: '',
          bankverbindung: '',
          standort: '',
          sprechzeiten: '',
          funktion: '',
          funktion2: '',
          abteilung: ''
          , PLZ: ''
          , dokument: ''
          , aktiv: true
        });
        alert('Neuer Kopfbogen erstellt');
        newKopfbogenName.value = '';
        await loadKopfboegen();
      } catch (error) {
        console.error('Fehler beim Erstellen:', error);
        alert('Fehler beim Erstellen des Kopfbogens');
      }
    };

    const deleteCurrentKopfbogen = async () => {
      if (confirm('Sind Sie sicher, dass Sie diesen Kopfbogen löschen möchten?')) {
        try {
          await kopfbogenService.delete(selectedKopfbogen.value.id);
          alert('Kopfbogen gelöscht');
          selectedKopfbogen.value = null;
          await loadKopfboegen();
        } catch (error) {
          console.error('Fehler beim Löschen:', error);
          alert('Fehler beim Löschen des Kopfbogens');
        }
      }
    };

    const createZuordnung = async () => {
      if (!newZuordnung.userid.trim() || !newZuordnung.kopfbogen.trim()) {
        alert('Bitte füllen Sie alle Felder aus');
        return;
      }

      try {
        await zuordnungService.create({
          userid: newZuordnung.userid,
          kopfbogen: newZuordnung.kopfbogen
        });
        alert('Zuordnung erstellt');
        newZuordnung.userid = '';
        newZuordnung.kopfbogen = '';
        await loadZuordnungen();
      } catch (error) {
        console.error('Fehler beim Erstellen der Zuordnung:', error);
        if (error.response?.data?.error) {
          alert(error.response.data.error);
        } else {
          alert('Fehler beim Erstellen der Zuordnung');
        }
      }
    };

    const deleteZuordnung = async (id) => {
      if (confirm('Sind Sie sicher?')) {
        try {
          await zuordnungService.delete(id);
          alert('Zuordnung gelöscht');
          await loadZuordnungen();
        } catch (error) {
          console.error('Fehler beim Löschen der Zuordnung:', error);
          alert('Fehler beim Löschen der Zuordnung');
        }
      }
    };

    onMounted(() => {
      loadKopfboegen();
      loadZuordnungen();
      loadBankverbindungen();
      loadStandorte();
    });

    return {
      kopfboegen,
      selectedKopfbogen,
      showBankManagement,
      showStandortManagement,
      showZuordnung,
      toggleZuordnung,
      toggleBankManagement,
      toggleStandortManagement,
      newKopfbogenName,
      formData,
      validationErrors,
      zuordnungen,
      newZuordnung,
      bankverbindungen,
      standorte,
      selectKopfbogen,
      saveKopfbogen,
      createNewKopfbogen,
      deleteCurrentKopfbogen,
      createZuordnung,
      deleteZuordnung
    };
  }
};
</script>

<style scoped>
.list-group-item {
  cursor: pointer;
}

.form-label {
  font-weight: 500;
  margin-top: 0.5rem;
}
</style>
