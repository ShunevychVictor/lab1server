"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TemperatureSensorsController = void 0;
const common_1 = require("@nestjs/common");
const temperature_sensors_service_1 = require("./temperature-sensors.service");
const create_temperature_sensor_dto_1 = require("./dto/create-temperature-sensor.dto");
const update_temperature_sensor_dto_1 = require("./dto/update-temperature-sensor.dto");
let TemperatureSensorsController = class TemperatureSensorsController {
    sensorsService;
    constructor(sensorsService) {
        this.sensorsService = sensorsService;
    }
    create(createSensorDto) {
        return this.sensorsService.create(createSensorDto);
    }
    findAll() {
        return this.sensorsService.findAll();
    }
    findOne(id) {
        return this.sensorsService.findOne(id);
    }
    update(id, updateSensorDto) {
        return this.sensorsService.update(id, updateSensorDto);
    }
    remove(id) {
        return this.sensorsService.remove(id);
    }
};
exports.TemperatureSensorsController = TemperatureSensorsController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_temperature_sensor_dto_1.CreateTemperatureSensorDto]),
    __metadata("design:returntype", void 0)
], TemperatureSensorsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], TemperatureSensorsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], TemperatureSensorsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_temperature_sensor_dto_1.UpdateTemperatureSensorDto]),
    __metadata("design:returntype", void 0)
], TemperatureSensorsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], TemperatureSensorsController.prototype, "remove", null);
exports.TemperatureSensorsController = TemperatureSensorsController = __decorate([
    (0, common_1.Controller)('sensors'),
    __metadata("design:paramtypes", [temperature_sensors_service_1.TemperatureSensorsService])
], TemperatureSensorsController);
//# sourceMappingURL=temperature-sensors.controller.js.map