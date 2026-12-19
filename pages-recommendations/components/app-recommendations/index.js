const resources = require("../../../pages/recommended-apps");
const { MyNavigate } = require("../../../92E6D340DCEBA85FF480BB4743653750.js");

Component({
    data: { resources },
    methods: {
        navigate(event) {
            const item = resources.find(app => app.id === event.currentTarget.dataset.id);
            if (item) MyNavigate(item);
        }
    }
});
