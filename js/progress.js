var HotPotatoesProgress = (function () {
    var STORAGE_KEY = 'hp_general_progress';
    var TASKS = [
        { id: 'Crucigrama', label: 'Crucigrama' },
        { id: 'Emparejamiento', label: 'Emparejamiento de Conceptos' },
        { id: 'Espacios', label: 'Complete los espacios en blanco' },
        { id: 'Oracion1', label: 'Ordena la Oración 1' },
        { id: 'Oracion2', label: 'Ordena la Oracion 2' },
        { id: 'Oracion3', label: 'Ordena la Oración 3' },
        { id: 'Oracion4', label: 'Ordena la Oración 4' },
        { id: 'Oracion5', label: 'Ordena la Oración 5' },
        { id: 'Quiz', label: 'Quiz' }
    ];

    function getCurrentPageId() {
        var page = decodeURIComponent(window.location.pathname.split('/').pop() || '');
        for (var i = 0; i < TASKS.length; i++) {
            var task = TASKS[i];
            if (page.indexOf(task.id) !== -1 || page === task.label || page === task.label + '.htm') {
                return task.id;
            }
        }
        return null;
    }

    function loadProgress() {
        try {
            var raw = localStorage.getItem(STORAGE_KEY);
            return raw ? JSON.parse(raw) : {};
        } catch (error) {
            return {};
        }
    }

    function saveProgress(data) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }

    function countCompleted(progress) {
        var count = 0;
        for (var i = 0; i < TASKS.length; i++) {
            if (progress[TASKS[i].id]) {
                count += 1;
            }
        }
        return count;
    }

    function renderProgress() {
        var progress = loadProgress();
        var completed = countCompleted(progress);
        var total = TASKS.length;
        var percent = Math.round((completed / total) * 100);
        var fill = document.getElementById('GeneralProgressFill');
        var text = document.getElementById('GeneralProgressText');
        if (fill) {
            fill.style.width = percent + '%';
        }
        if (text) {
            if (percent === 100) {
                text.innerHTML = '<span id="GeneralProgressComplete">¡100% completado! Todas las actividades están completas.</span>';
            } else {
                text.textContent = completed + ' de ' + total + ' ejercicios completados (' + percent + '%)';
            }
        }
    }

    function renderBar() {
        var wrapper = document.createElement('div');
        wrapper.id = 'GeneralProgressWrapper';
        wrapper.innerHTML = '<h3>Progreso general</h3>' +
            '<div id="GeneralProgressBar"><div id="GeneralProgressFill"></div></div>' +
            '<div id="GeneralProgressText"></div>';

        var insertBefore = document.body.firstChild;
        document.body.insertBefore(wrapper, insertBefore);
        renderProgress();
    }

    function resetProgress() {
        localStorage.removeItem(STORAGE_KEY);
        renderProgress();
    }

    function markExerciseCompleted(exerciseId) {
        if (!exerciseId) {
            return;
        }
        var progress = loadProgress();
        if (progress[exerciseId]) {
            return;
        }
        progress[exerciseId] = true;
        saveProgress(progress);
        renderProgress();
    }

    function init() {
        if (!document.body) {
            return;
        }
        renderBar();
        var resetButton = document.getElementById('ResetProgressButton');
        if (resetButton) {
            resetButton.addEventListener('click', resetProgress);
        }
    }

    return {
        init: init,
        markExerciseCompleted: markExerciseCompleted,
        getCurrentPageId: getCurrentPageId
    };
})();

window.addEventListener('load', function () {
    HotPotatoesProgress.init();
});
