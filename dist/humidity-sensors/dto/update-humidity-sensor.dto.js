"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateHumiditySensorDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_humidity_sensor_dto_1 = require("./create-humidity-sensor.dto");
class UpdateHumiditySensorDto extends (0, mapped_types_1.PartialType)(create_humidity_sensor_dto_1.CreateHumiditySensorDto) {
}
exports.UpdateHumiditySensorDto = UpdateHumiditySensorDto;
//# sourceMappingURL=update-humidity-sensor.dto.js.map