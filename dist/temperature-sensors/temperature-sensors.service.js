"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TemperatureSensorsService = void 0;
const common_1 = require("@nestjs/common");
const uuid_1 = require("uuid");
let TemperatureSensorsService = class TemperatureSensorsService {
    sensors = [];
    create(createSensorDto) {
        const sensor = {
            ...createSensorDto,
            id: (0, uuid_1.v4)(),
            timestamp: new Date(),
        };
        this.sensors.push(sensor);
        return sensor;
    }
    findAll() {
        return this.sensors;
    }
    findOne(id) {
        const sensor = this.sensors.find((s) => s.id === id);
        if (!sensor)
            throw new common_1.NotFoundException(`sensor with id
${id} not found`);
        return sensor;
    }
    update(id, updateSensorDto) {
        const sensor = this.findOne(id);
        Object.assign(sensor, updateSensorDto);
        return sensor;
    }
    remove(id) {
        const sensor = this.findOne(id);
        this.sensors = this.sensors.filter((s) => s.id !==
            sensor.id);
    }
};
exports.TemperatureSensorsService = TemperatureSensorsService;
exports.TemperatureSensorsService = TemperatureSensorsService = __decorate([
    (0, common_1.Injectable)()
], TemperatureSensorsService);
//# sourceMappingURL=temperature-sensors.service.js.map