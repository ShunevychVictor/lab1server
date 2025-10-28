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
exports.HumiditySensorsController = void 0;
const common_1 = require("@nestjs/common");
const humidity_sensors_service_1 = require("./humidity-sensors.service");
const create_humidity_sensor_dto_1 = require("./dto/create-humidity-sensor.dto");
const update_humidity_sensor_dto_1 = require("./dto/update-humidity-sensor.dto");
let HumiditySensorsController = class HumiditySensorsController {
    humiditySensorsService;
    constructor(humiditySensorsService) {
        this.humiditySensorsService = humiditySensorsService;
    }
    create(createSensorDto) {
        return this.humiditySensorsService.create(createSensorDto);
    }
    findAll() {
        return this.humiditySensorsService.findAll();
    }
    findOne(id) {
        return this.humiditySensorsService.findOne(id);
    }
    update(id, updateSensorDto) {
        return this.humiditySensorsService.update(id, updateSensorDto);
    }
    remove(id) {
        return this.humiditySensorsService.remove(id);
    }
};
exports.HumiditySensorsController = HumiditySensorsController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_humidity_sensor_dto_1.CreateHumiditySensorDto]),
    __metadata("design:returntype", void 0)
], HumiditySensorsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], HumiditySensorsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], HumiditySensorsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_humidity_sensor_dto_1.UpdateHumiditySensorDto]),
    __metadata("design:returntype", void 0)
], HumiditySensorsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], HumiditySensorsController.prototype, "remove", null);
exports.HumiditySensorsController = HumiditySensorsController = __decorate([
    (0, common_1.Controller)('humidity-sensors'),
    __metadata("design:paramtypes", [humidity_sensors_service_1.HumiditySensorsService])
], HumiditySensorsController);
//# sourceMappingURL=humidity-sensors.controller.js.map